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
      {id: 5, displayName: "Borsigwalde", icon: LucideMapPin},
      {id: 5, displayName: "Frohnau", icon: LucideMapPin},
      {id: 5, displayName: "Heiligensee", icon: LucideMapPin},
      {id: 5, displayName: "Hermsdorf", icon: LucideMapPin},
      {id: 5, displayName: "Konradshöhe", icon: LucideMapPin},
      {id: 5, displayName: "Lübars", icon: LucideMapPin},
      {id: 5, displayName: "Märkisches Viertel", icon: LucideMapPin},
      {id: 5, displayName: "Reinickendorf", icon: LucideMapPin},
      {id: 5, displayName: "Tegel", icon: LucideMapPin},
      {id: 5, displayName: "Reinickendorf", icon: LucideMapPin},
      {id: 5, displayName: "Waidmannslust", icon: LucideMapPin},
      {id: 5, displayName: "Wittenau", icon: LucideMapPin}
    ]
  }
}
