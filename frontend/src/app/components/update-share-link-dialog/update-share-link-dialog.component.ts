import {Component, effect, inject, input, model, output, signal, untracked, WritableSignal} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {Toast} from "@openng/optimus-ui/toast";
import {InputText} from "@openng/optimus-ui/inputtext";
import {Button} from "@openng/optimus-ui/button";
import {MessageService} from "@openng/optimus-ui/api";
import {Dialog} from '@openng/optimus-ui/dialog';
import {MultiSelect} from '@openng/optimus-ui/multiselect';
import {TagService} from '../../services/tag/tag-service';
import {HttpErrorResponse} from '@angular/common/http';
import {ShareLinkService} from '../../services/share-link/share-link.service';
import {ShareLinkUpdateEntity} from '../../entities/share-link/share-link-update.entity';
import {InputNumber} from '@openng/optimus-ui/inputnumber';
import {ToggleSwitch} from '@openng/optimus-ui/toggleswitch';
import {ShareLinkEntity} from '../../entities/share-link/share-link.entity';

@Component({
  selector: "app-update-share-link-dialog",
  imports: [FormsModule, Toast, InputText, Button, Dialog, MultiSelect, InputNumber, ToggleSwitch],
  providers: [MessageService],
  templateUrl: "./update-share-link-dialog.component.html",
  host: {
    class: "w-full",
  },
})
export class UpdateShareLinkDialogComponent {
  visible = model<boolean>(false);
  shareLink = input.required<ShareLinkEntity>();
  updateShareLinkEvent = output<boolean>();
  protected formName = signal("");
  protected formLatitude = signal(52.60440283711157);
  protected formLongitude = signal(13.308563232421877);
  protected formZoom = signal(12);
  protected formTags: WritableSignal<number[]> = signal([]);
  protected formCountClicks: WritableSignal<boolean> = signal(true);
  protected tagService = inject(TagService);
  private shareLinkService = inject(ShareLinkService);
  private messageService = inject(MessageService);

  constructor() {
    effect(() => {
      this.shareLink();
      untracked(() => {
        this.formName.set(this.shareLink().name);
        this.formLatitude.set(this.shareLink().latitude);
        this.formLongitude.set(this.shareLink().longitude);
        this.formZoom.set(this.shareLink().zoom);
        this.formTags.set(this.shareLink().tagIds);
        this.formCountClicks.set(this.shareLink().countClicks);
      });
    });
  }

  cancel() {
    this.visible.set(false);
  }

  submit() {
    const newShareLink: ShareLinkUpdateEntity = {
      name: this.formName(),
      latitude: this.formLatitude(),
      longitude: this.formLongitude(),
      zoom: this.formZoom(),
      tagIds: this.formTags(),
      countClicks: this.formCountClicks(),

    }
    this.shareLinkService.updateShareLink(newShareLink, this.shareLink().id).subscribe({
      next: (data) => {
        this.messageService.add({
          severity: "success",
          summary: "Speichern",
          detail: `ShareLink ${data.name} geändert`
        });
        this.updateShareLinkEvent.emit(true)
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
