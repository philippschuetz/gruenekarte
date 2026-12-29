import {inject, Injectable} from "@angular/core";
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {ShareLinkEntity} from '../../entities/share-link/share-link.entity';
import {ShareLinkCreateEntity} from '../../entities/share-link/share-link-create.entity';
import {ShareLinkUpdateEntity} from '../../entities/share-link/share-link-update.entity';

@Injectable({
  providedIn: "root",
})
export class ShareLinkService {
  private readonly httpClient = inject(HttpClient);
  private readonly sessionStorageKey = "gk_shareToken";

  public getShareLinks(): Observable<ShareLinkEntity[]> {
    return this.httpClient.get<ShareLinkEntity[]>("/api/sharelinks");
  }

  public getShareLinkByShareToken(shareToken: string): Observable<ShareLinkEntity> {
    let count = true;
    if (this.shareLinkClicked(shareToken)) {
      count = false;
    } else {
      this.markShareLinkAsClicked(shareToken);
    }
    return this.httpClient.get<ShareLinkEntity>(`/api/sharelinks/${shareToken}?count=${count}`);
  }

  public createShareLink(data: ShareLinkCreateEntity): Observable<ShareLinkEntity> {
    return this.httpClient.post<ShareLinkEntity>("/api/sharelinks", data);
  }

  public updateShareLink(data: ShareLinkUpdateEntity, id: number): Observable<ShareLinkEntity> {
    return this.httpClient.patch<ShareLinkEntity>(`/api/sharelinks/${id}`, data);
  }

  public deleteShareLink(id: number): Observable<{}> {
    return this.httpClient.delete<{}>(`/api/sharelinks/${id}`);
  }

  private getShareTokensFromSessionStorage(): string[] {
    const fromSessionStorage = JSON.parse(sessionStorage.getItem(this.sessionStorageKey)!);
    return Array.isArray(fromSessionStorage) ? fromSessionStorage : [];
  }

  private markShareLinkAsClicked(shareToken: string) {
    const tokens = this.getShareTokensFromSessionStorage();
    tokens.push(shareToken);
    sessionStorage.setItem(this.sessionStorageKey, JSON.stringify(tokens));
  }

  private shareLinkClicked(shareToken: string): boolean {
    const tokens = this.getShareTokensFromSessionStorage();
    return tokens.includes(shareToken);
  }
}
