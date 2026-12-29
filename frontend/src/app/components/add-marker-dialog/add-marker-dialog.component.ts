import {Component, effect, inject, input, model, output, signal, untracked, WritableSignal} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {Toast} from "@openng/optimus-ui/toast";
import {InputText} from "@openng/optimus-ui/inputtext";
import {Button} from "@openng/optimus-ui/button";
import {MessageService} from "@openng/optimus-ui/api";
import {Dialog} from '@openng/optimus-ui/dialog';
import {MarkerService} from '../../services/marker/marker-service';
import {MultiSelect} from '@openng/optimus-ui/multiselect';
import {InputNumber} from '@openng/optimus-ui/inputnumber';
import {TagService} from '../../services/tag/tag-service';
import {MarkerCreateEntity} from '../../entities/marker/marker-create.entity';
import {Textarea} from '@openng/optimus-ui/textarea';
import {HttpErrorResponse} from '@angular/common/http';

@Component({
  selector: "app-add-marker-dialog",
  imports: [FormsModule, Toast, InputText, Button, Dialog, MultiSelect, InputNumber, Textarea],
  providers: [MessageService],
  templateUrl: "./add-marker-dialog.component.html",
  host: {
    class: "w-full",
  },
})
export class AddMarkerDialogComponent {
  visible = model<boolean>(false);
  latitude = input.required<number>();
  longitude = input.required<number>();
  newMarkerEvent = output<boolean>();
  protected tagService = inject(TagService);
  protected formName = signal("");
  protected formDescription = signal("");
  protected formUrl = signal("");
  protected formLatitude = signal(0.0);
  protected formLongitude = signal(0.0);
  protected formTags: WritableSignal<number[]> = signal([]);
  private markerService = inject(MarkerService);
  private messageService = inject(MessageService);

  constructor() {
    effect(() => {
      this.latitude();
      this.longitude();
      untracked(() => {
        this.formLatitude.set(this.latitude());
        this.formLongitude.set(this.longitude());
      });
    });
  }

  cancel() {
    this.visible.set(false);
  }

  submit() {
    const newMarker: MarkerCreateEntity = {
      description: this.formDescription(),
      latitude: this.formLatitude(),
      longitude: this.formLongitude(),
      name: this.formName(),
      tagIds: this.formTags(),
      url: this.formUrl()

    }
    this.markerService.createMarker(newMarker).subscribe({
      next: (data) => {
        this.messageService.add({
          severity: "success",
          summary: "Anlegen",
          detail: `Marker ${data.name} hinzugefügt`
        });
        this.newMarkerEvent.emit(true)
        this.visible.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.messageService.add({
          severity: "error",
          summary: "Ladefehler",
          detail: err.error.title ?? err.message,
        });
      },
    })
  }
}
