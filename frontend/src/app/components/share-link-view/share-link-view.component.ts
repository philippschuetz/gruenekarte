import {Component, DOCUMENT, inject, input, OnInit, signal} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {MessageService} from "@openng/optimus-ui/api";
import {ShareLinkService} from '../../services/share-link/share-link.service';
import {HttpErrorResponse} from '@angular/common/http';
import {TagService} from '../../services/tag/tag-service';
import {Button} from '@openng/optimus-ui/button';
import {LucideDynamicIcon} from '@lucide/angular';
import {Toast} from '@openng/optimus-ui/toast';
import {Divider} from '@openng/optimus-ui/divider';
import {AddShareLinkDialogComponent} from '../add-share-link-dialog/add-share-link-dialog.component';
import {UpdateShareLinkDialogComponent} from '../update-share-link-dialog/update-share-link-dialog.component';
import {MarkerEntity} from '../../entities/marker/marker.entity';
import {ShareLinkEntity} from '../../entities/share-link/share-link.entity';

@Component({
  selector: "app-share-link-view",
  imports: [FormsModule, Button, LucideDynamicIcon, Toast, Divider, AddShareLinkDialogComponent, UpdateShareLinkDialogComponent],
  providers: [MessageService],
  templateUrl: "./share-link-view.component.html",
  host: {
    class: "w-full",
  },
})
export class ShareLinkViewComponent implements OnInit {
  markers = input.required<MarkerEntity[]>();
  protected shareLinks = signal<ShareLinkEntity[]>([]);
  protected addShareLinkDialogVisible = signal(false);
  protected updateShareLinkDialogVisible = signal(false);
  protected selectedShareLink = signal<ShareLinkEntity>({
    clicksCount: 0, countClicks: false, id: 0, latitude: 0, longitude: 0, name: "", shareToken: "", tagIds: [], zoom: 0

  });
  protected readonly tagService = inject(TagService);
  private readonly shareLinkService = inject(ShareLinkService);
  private readonly messageService = inject(MessageService);
  private readonly document = inject(DOCUMENT);

  loadShareLinks() {
    this.shareLinkService.getShareLinks().subscribe({
      next: (data) => {
        this.shareLinks.set(data)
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

  ngOnInit(): void {
    this.loadShareLinks()
  }

  async copyShareLink(shareLink: ShareLinkEntity) {
    const url = new URL(
      `/?share=${encodeURIComponent(shareLink.shareToken)}`,
      this.document.location.origin,
    );

    try {
      await navigator.clipboard.writeText(url.toString());
      this.messageService.add({severity: "success", summary: "Kopiert", detail: "In die Zwischenablage kopiert"});
    } catch {
      this.messageService.add({
        severity: "error",
        summary: "Kopieren fehlgeschlagen",
        detail: "Link konnte nicht kopiert werden"
      });
    }
  }


  addShareLink() {
    this.addShareLinkDialogVisible.set(true);
  }

  updateShareLink(shareLink: ShareLinkEntity) {
    this.selectedShareLink.set(shareLink);
    this.updateShareLinkDialogVisible.set(true);
  }

  deleteShareLink(shareLink: ShareLinkEntity) {
    this.shareLinkService.deleteShareLink(shareLink.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: "Löschen",
          detail: `ShareLink ${shareLink.name} gelöscht`
        });
        this.loadShareLinks()
      },
      error: (err: HttpErrorResponse) => {
        this.messageService.add({
          severity: "error",
          summary: "Fehler",
          detail: err.error.title ?? err.message,
        });
      },
    })
  }
}
