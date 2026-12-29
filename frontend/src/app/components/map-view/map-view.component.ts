import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  OnInit,
  signal,
  untracked,
  ViewChild,
  WritableSignal
} from "@angular/core";
import {TableModule} from "@openng/optimus-ui/table";
import {ActivatedRoute, RouterLink} from '@angular/router';
import * as L from "leaflet";
import {Icon, LeafletMap, Marker, TileLayer} from "leaflet";
import {FormsModule} from '@angular/forms';
import {Button} from '@openng/optimus-ui/button';
import {LucideDynamicIcon} from '@lucide/angular';
import {InputText} from '@openng/optimus-ui/inputtext';
import {MultiSelect} from '@openng/optimus-ui/multiselect';
import {MarkerService} from '../../services/marker/marker-service';
import {MarkerClusterGroup} from 'leaflet.markercluster';
import {TagService} from '../../services/tag/tag-service';
import {TagEntity} from '../../entities/tag/tag.entity';
import {HttpErrorResponse} from '@angular/common/http';
import {MessageService} from '@openng/optimus-ui/api';
import {AuthService} from '../../services/auth/auth-service';
import {AddMarkerDialogComponent} from '../add-marker-dialog/add-marker-dialog.component';
import {Message} from '@openng/optimus-ui/message';
import {UpdateMarkerDialogComponent} from '../update-marker-dialog/update-marker-dialog.component';
import {Toast} from '@openng/optimus-ui/toast';
import {ShareLinkViewComponent} from '../share-link-view/share-link-view.component';
import {ShareLinkService} from '../../services/share-link/share-link.service';
import {MarkerEntity} from '../../entities/marker/marker.entity';

@Component({
  selector: "app-map-view",
  imports: [TableModule, FormsModule, Button, LucideDynamicIcon, InputText, MultiSelect, AddMarkerDialogComponent, Message, RouterLink, UpdateMarkerDialogComponent, Toast, ShareLinkViewComponent],
  templateUrl: "./map-view.component.html",
  providers: [MessageService],
  standalone: true
})
export class MapViewComponent implements OnInit {
  protected markers = signal<MarkerEntity[]>([]);
  protected selectedTagsFilter: WritableSignal<TagEntity[]> = signal([]);
  protected clickedLatitude = signal(0);
  protected clickedLongitude = signal(0);
  protected readonly tags = signal<TagEntity[]>([]);
  protected searchTextFilter = signal<string>("")
  markersFiltered = computed(() => {
    const query = this.searchTextFilter().trim().toLowerCase();

    return this.markers().filter(marker => {
      const matchesText =
        !query ||
        [marker.name, marker.description, marker.url].some(field =>
          field?.toLowerCase().includes(query),
        );

      const matchesTags = this.selectedTagsFilter().every((tag) => marker.tagIds.includes(tag.id));

      return matchesText && matchesTags;
    });
  });
  protected addMarkerDialogVisible = signal(false);
  protected updateMarkerDialogVisible = signal(false);
  protected selectedMarker: WritableSignal<MarkerEntity> = signal({
    id: -1,
    name: "",
    description: "",
    url: "",
    latitude: 0.0,
    longitude: 0.0,
    tagIds: []
  })
  protected readonly loading = signal(false);
  protected authService = inject(AuthService);
  protected tagService = inject(TagService);
  private readonly messageService = inject(MessageService);
  private markerService: MarkerService = inject(MarkerService);
  private shareLinkService: ShareLinkService = inject(ShareLinkService);
  private route = inject(ActivatedRoute);
  private markerMap!: L.Map;
  @ViewChild("mapContainer") private mapContainer: ElementRef<HTMLElement> | undefined;
  private markerLayer = new MarkerClusterGroup();
  private readonly initialLatitude = signal(52.60440283711157);
  private readonly initialLongitude = signal(13.308563232421877);
  private readonly initialZoom = signal(12);
  private readonly sunflowerIcon = new Icon({
    iconUrl: 'sunflower-pin.svg',
    // iconSize: [32, 40],
    iconSize: [48, 60],
    iconAnchor: [16, 40],
    popupAnchor: [0, -36],
  });

  constructor() {
    effect(() => {
      this.markersFiltered();
      untracked(() => this.placeMarkers());
    });
  }

  addTagToFilter(tag: TagEntity) {
    this.selectedTagsFilter.update(current =>
      current.some(t => t.id === tag.id)
        ? current.filter(t => t.id !== tag.id)
        : [...current, tag]
    );
  }

  updateMarker(marker: MarkerEntity) {
    this.selectedMarker.set(marker)
    this.updateMarkerDialogVisible.set(true);
  }

  deleteMarker(marker: MarkerEntity) {
    this.markerService.deleteMarker(marker.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: "success",
          summary: "Löschen,",
          detail: `Marker ${marker.name} gelöscht`
        });
        this.initMarkers()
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

  initMarkers(): void {
    this.markerService.getMarkers().subscribe({
      next: (data) => {
        this.markers.set(data)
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

  evalShareToken() {
    this.route.queryParams.subscribe(params => {
      const shareToken = params['share'];
      console.log(shareToken);
      if (shareToken === undefined)
        return;
      this.shareLinkService.getShareLinkByShareToken(shareToken).subscribe({
        next: (data) => {
          console.log("evaluated share token", data);
          this.initialLatitude.set(data.latitude);
          this.initialLongitude.set(data.longitude);
          this.initialZoom.set(data.zoom);
          this.markerMap.setView([data.latitude, data.longitude], data.zoom)
          data.tagIds.forEach((tagId) => this.addTagToFilter(this.tagService.getTagMapping(tagId)));

        },
        error: (err: HttpErrorResponse) => {
          console.log("failed while evaluating share token", err);
        },
      })
    });
  }

  ngOnInit(): void {
    this.tags.set(this.tagService.getTags())
    this.initMarkers()
  }

  addMarker(e: L.LeafletPointerEvent) {
    if (this.authService.isLoggedIn()) {
      this.clickedLatitude.set(e.latlng.lat);
      this.clickedLongitude.set(e.latlng.lng);
      this.addMarkerDialogVisible.set(true);
    }
  }

  scrollMarkerList(e: L.LeafletPointerEvent, marker: MarkerEntity) {
    const element = document.getElementById(`markerlist-${marker.id}`)!;
    const list = element.parentElement!;

    list.scrollIntoView({behavior: 'smooth', block: 'nearest'});

    const top =
      element.getBoundingClientRect().top -
      list.getBoundingClientRect().top -
      list.clientTop +
      list.scrollTop;

    list.scrollTo({top, behavior: 'smooth'});
    element.focus({preventScroll: true});
  }

  ngAfterViewInit() {
    this.evalShareToken();
    this.initMap();
    this.placeMarkers();
  }

  ngOnDestroy() {
    this.markerMap.remove();
  }

  placeMarkers() {
    this.markerLayer.clearLayers()
    for (const marker of this.markersFiltered()) {
      const newMarker = new Marker([marker.latitude, marker.longitude], {icon: this.sunflowerIcon}).addTo(this.markerLayer);
      newMarker.on("click", (event) => {
        this.scrollMarkerList(event, marker);
      })
    }
  }

  focusLocationOnMap(lat: number, lng: number) {
    this.markerMap.panTo([lat, lng], {
      duration: 0.5,
    });
  }

  initMap() {
    this.markerMap = new LeafletMap(this.mapContainer?.nativeElement!);
    new TileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.markerMap);
    this.markerLayer.addTo(this.markerMap);

    this.markerMap.on("click", (event) => {
      this.addMarker(event);
    });

    this.markerMap.setView([this.initialLatitude(), this.initialLongitude()], this.initialZoom());
  }
}
