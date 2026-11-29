import {Injectable} from "@angular/core";
import {TagEntity} from '../../entities/tag/tag.entity';
import {
  LucideClipboardCheck,
  LucideClipboardClock,
  LucideHouseHeart,
  LucideMapPin,
  LucideStethoscope
} from '@lucide/angular';

@Injectable({
  providedIn: "root",
})
export class TagService {

  public getTags(): TagEntity[] {
    return [
      {id: 0, displayName: "Umgesetzt", icon: LucideClipboardCheck},
      {id: 1, displayName: "Geplant", icon: LucideClipboardClock},
      {id: 2, displayName: "Gesundheit", icon: LucideStethoscope},
      {id: 3, displayName: "Soziales", icon: LucideHouseHeart},
      {id: 4, displayName: "Borsigwalde", icon: LucideMapPin},
      {id: 5, displayName: "Frohnau", icon: LucideMapPin},
      {id: 6, displayName: "Heiligensee", icon: LucideMapPin},
      {id: 7, displayName: "Hermsdorf", icon: LucideMapPin},
      {id: 8, displayName: "Konradshöhe", icon: LucideMapPin},
      {id: 9, displayName: "Lübars", icon: LucideMapPin},
      {id: 10, displayName: "Märkisches Viertel", icon: LucideMapPin},
      {id: 11, displayName: "Reinickendorf", icon: LucideMapPin},
      {id: 12, displayName: "Tegel", icon: LucideMapPin},
      {id: 13, displayName: "Reinickendorf", icon: LucideMapPin},
      {id: 14, displayName: "Waidmannslust", icon: LucideMapPin},
      {id: 15, displayName: "Wittenau", icon: LucideMapPin}
    ]
  }
}
