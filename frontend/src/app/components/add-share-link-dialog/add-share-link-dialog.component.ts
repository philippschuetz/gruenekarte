import {Component, inject, model, output, signal, WritableSignal} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {Toast} from "@openng/optimus-ui/toast";
import {InputText} from "@openng/optimus-ui/inputtext";
import {Button} from "@openng/optimus-ui/button";
import {MessageService} from "@openng/optimus-ui/api";
import {Dialog} from '@openng/optimus-ui/dialog';
import {MultiSelect} from '@openng/optimus-ui/multiselect';
import {InputNumber} from '@openng/optimus-ui/inputnumber';
import {TagService} from '../../services/tag/tag-service';
import {HttpErrorResponse} from '@angular/common/http';
import {ShareLinkCreateEntity} from '../../entities/share-link/share-link-create.entity';
import {ShareLinkService} from '../../services/share-link/share-link.service';
import {ToggleSwitch} from '@openng/optimus-ui/toggleswitch';

@Component({
  selector: "app-add-share-link-dialog",
  imports: [FormsModule, Toast, InputText, Button, Dialog, MultiSelect, InputNumber, ToggleSwitch],
  providers: [MessageService],
  templateUrl: "./add-share-link-dialog.component.html",
  host: {
    class: "w-full",
  },
})
export class AddShareLinkDialogComponent {
  visible = model<boolean>(false);
  newShareLinkEvent = output<boolean>();
  protected tagService = inject(TagService);
  protected formName = signal("");
  protected formLatitude = signal(52.60440283711157);
  protected formLongitude = signal(13.308563232421877);
  protected formZoom = signal(12);
  protected formTags: WritableSignal<number[]> = signal([]);
  protected formCountClicks: WritableSignal<boolean> = signal(true);
  private shareLinkService = inject(ShareLinkService);
  private messageService = inject(MessageService);

  cancel() {
    this.visible.set(false);
  }

  submit() {
    const newShareLink: ShareLinkCreateEntity = {
      name: this.formName(),
      latitude: this.formLatitude(),
      longitude: this.formLongitude(),
      zoom: this.formZoom(),
      tagIds: this.formTags(),
      countClicks: this.formCountClicks(),

    }
    this.shareLinkService.createShareLink(newShareLink).subscribe({
      next: (data) => {
        this.messageService.add({
          severity: "success",
          summary: "Anlegen",
          detail: `ShareLink ${data.name} erstellt`
        });
        this.newShareLinkEvent.emit(true)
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
