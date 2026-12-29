import {TagEntity} from '../tag/tag.entity';

export interface ShareLinkTagsEntity {
  id: number;
  shareToken: string;
  name: string;
  latitude: number;
  longitude: number;
  zoom: number;
  tags: TagEntity[];
  countClicks: boolean;
  clicksCount: number;
}
