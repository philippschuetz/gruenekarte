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

  private readonly tagList: TagEntity[] = [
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
    {id: 13, displayName: "Waidmannslust", icon: LucideMapPin},
    {id: 14, displayName: "Wittenau", icon: LucideMapPin}
  ]

  private readonly tagMap = new Map<number, TagEntity>([
    [0, {id: 0, displayName: "Umgesetzt", icon: LucideClipboardCheck}],
    [1, {id: 1, displayName: "Geplant", icon: LucideClipboardClock}],
    [2, {id: 2, displayName: "Gesundheit", icon: LucideStethoscope}],
    [3, {id: 3, displayName: "Soziales", icon: LucideHouseHeart}],
    [4, {id: 4, displayName: "Borsigwalde", icon: LucideMapPin}],
    [5, {id: 5, displayName: "Frohnau", icon: LucideMapPin}],
    [6, {id: 6, displayName: "Heiligensee", icon: LucideMapPin}],
    [7, {id: 7, displayName: "Hermsdorf", icon: LucideMapPin}],
    [8, {id: 8, displayName: "Konradshöhe", icon: LucideMapPin}],
    [9, {id: 9, displayName: "Lübars", icon: LucideMapPin}],
    [10, {id: 10, displayName: "Märkisches Viertel", icon: LucideMapPin}],
    [11, {id: 11, displayName: "Reinickendorf", icon: LucideMapPin}],
    [12, {id: 12, displayName: "Tegel", icon: LucideMapPin}],
    [13, {id: 13, displayName: "Waidmannslust", icon: LucideMapPin}],
    [14, {id: 14, displayName: "Wittenau", icon: LucideMapPin}],
  ])

  public getTags(): TagEntity[] {
    return this.tagList;
  }

  public getTagMapping(tagId: number) {
    return this.tagMap.get(tagId)!
  }
}
