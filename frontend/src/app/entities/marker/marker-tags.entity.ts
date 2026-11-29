import {TagEntity} from '../tag/tag.entity';

export interface MarkerTagsEntity {
  id: number;
  name: string;
  description: string;
  url?: string;
  latitude: number;
  longitude: number;
  tags: TagEntity[];
}
