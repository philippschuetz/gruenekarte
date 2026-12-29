import {Component, effect, inject, input, model, output, signal, untracked, WritableSignal} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {Toast} from "@openng/optimus-ui/toast";
import {InputText} from "@openng/optimus-ui/inputtext";
import {Button} from "@openng/optimus-ui/button";
import {MessageService} from "@openng/optimus-ui/api";
import {Dialog} from '@openng/optimus-ui/dialog';
import {MarkerService} from '../../services/marker/marker-service';
import {MultiSelect} from '@openng/optimus-ui/multiselect';
import {TagService} from '../../services/tag/tag-service';
import {Textarea} from '@openng/optimus-ui/textarea';
import {HttpErrorResponse} from '@angular/common/http';
import {MarkerUpdateEntity} from '../../entities/marker/marker-update.entity';
import {MarkerEntity} from '../../entities/marker/marker.entity';

@Component({
  selector: "app-update-marker-dialog",
  imports: [FormsModule, Toast, InputText, Button, Dialog, MultiSelect, Textarea],
  providers: [MessageService],
  templateUrl: "./update-marker-dialog.component.html",
  host: {
    class: "w-full",
  },
})
export class UpdateMarkerDialogComponent {
  visible = model<boolean>(false);
  marker = input.required<MarkerEntity>();
  updateMarkerEvent = output<boolean>();
  protected tagService = inject(TagService);
  protected formName = signal("");
  protected formDescription = signal("");
  protected formUrl = signal("");
  protected formTags: WritableSignal<number[]> = signal([]);
  private markerService = inject(MarkerService);
  private messageService = inject(MessageService);

  constructor() {
    effect(() => {
      this.marker();
      untracked(() => {
        this.formName.set(this.marker().name);
        this.formDescription.set(this.marker().description);
        this.formUrl.set(this.marker().url === undefined ? "" : this.marker().url!);
        this.formTags.set(this.marker().tagIds);
      });
    });
  }

  cancel() {
    this.visible.set(false);
  }

  submit() {
    const newMarker: MarkerUpdateEntity = {
      description: this.formDescription(),
      name: this.formName(),
      tagIds: this.formTags(),
      url: this.formUrl()

    }
    this.markerService.updateMarker(newMarker, this.marker().id).subscribe({
      next: (data) => {
        this.messageService.add({
          severity: "success",
          summary: "Speichern",
          detail: `Marker ${data.name} geändert`
        });
        this.updateMarkerEvent.emit(true)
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
