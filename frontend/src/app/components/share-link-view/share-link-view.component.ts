import {Component, DOCUMENT, inject, input, OnInit, signal} from "@angular/core";
import {FormsModule} from "@angular/forms";
import {MessageService} from "@openng/optimus-ui/api";
import {MarkerTagsEntity} from '../../entities/marker/marker-tags.entity';
import {ShareLinkService} from '../../services/share-link/share-link.service';
import {HttpErrorResponse} from '@angular/common/http';
import {TagService} from '../../services/tag/tag-service';
import {TagEntity} from '../../entities/tag/tag.entity';
import {ShareLinkTagsEntity} from '../../entities/share-link/share-link-tags.entity';
import {Button} from '@openng/optimus-ui/button';
import {LucideDynamicIcon} from '@lucide/angular';
import {Toast} from '@openng/optimus-ui/toast';
import {Divider} from '@openng/optimus-ui/divider';
import {AddShareLinkDialogComponent} from '../add-share-link-dialog/add-share-link-dialog.component';
import {UpdateShareLinkDialogComponent} from '../update-share-link-dialog/update-share-link-dialog.component';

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
  markers = input.required<MarkerTagsEntity[]>();
  protected readonly tags = signal<TagEntity[]>([]);
  protected shareLinks = signal<ShareLinkTagsEntity[]>([]);
  protected addShareLinkDialogVisible = signal(false);
  protected updateShareLinkDialogVisible = signal(false);
  protected selectedShareLink = signal<ShareLinkTagsEntity>({
    clicksCount: 0, countClicks: false, id: 0, latitude: 0, longitude: 0, name: "", shareToken: "", tags: [], zoom: 0

  });
  private readonly shareLinkService = inject(ShareLinkService);
  private readonly tagService = inject(TagService);
  private readonly messageService = inject(MessageService);
  private readonly document = inject(DOCUMENT);

  loadShareLinks() {
    this.shareLinkService.getShareLinks().subscribe({
      next: (data) => {
        this.tags.set(this.tagService.getTags())
        const withTags = this.tagService.attachTags(data, this.tagService.getTags())
        this.shareLinks.set(withTags)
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

  async copyShareLink(shareLink: ShareLinkTagsEntity) {
    const url = new URL(
      `/?share=${encodeURIComponent(shareLink.shareToken)}`,
      this.document.location.origin,
    );

    try {
      await navigator.clipboard.writeText(url.toString());
      this.messageService.add({severity: 'success', summary: 'Link copied'});
    } catch {
      this.messageService.add({severity: 'error', summary: 'Could not copy link'});
    }
  }


  addShareLink() {
    this.addShareLinkDialogVisible.set(true);
  }

  updateShareLink(shareLink: ShareLinkTagsEntity) {
    this.selectedShareLink.set(shareLink);
    this.updateShareLinkDialogVisible.set(true);
  }

  deleteShareLink(shareLink: ShareLinkTagsEntity) {
    this.shareLinkService.deleteShareLink(shareLink.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: `ShareLink ${shareLink.name} gelöscht`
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
