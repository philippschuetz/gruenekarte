import {inject, Injectable} from "@angular/core";
import {Observable} from 'rxjs';
import {HttpClient} from '@angular/common/http';
import {MarkerEntity} from '../../entities/marker/marker.entity';
import {MarkerCreateEntity} from '../../entities/marker/marker-create.entity';
import {MarkerUpdateEntity} from '../../entities/marker/marker-update.entity';

@Injectable({
  providedIn: "root",
})
export class MarkerService {
  private readonly httpClient = inject(HttpClient);

  public getMarkers(): Observable<MarkerEntity[]> {
    return this.httpClient.get<MarkerEntity[]>("/api/markers");
  }

  public createMarker(data: MarkerCreateEntity): Observable<MarkerEntity> {
    data.url = data.url === "" ? null : data.url;
    return this.httpClient.post<MarkerEntity>("/api/markers", data);
  }

  public updateMarker(data: MarkerUpdateEntity, id: number): Observable<MarkerEntity> {
    data.url = data.url === "" ? null : data.url;
    return this.httpClient.patch<MarkerEntity>(`/api/markers/${id}`, data);
  }

  public deleteMarker(id: number): Observable<{}> {
    return this.httpClient.delete<{}>(`/api/markers/${id}`);
  }
}
