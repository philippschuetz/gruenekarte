export interface ShareLinkCreateEntity {
  name: string;
  latitude: number;
  longitude: number;
  zoom: number;
  tagIds: number[];
  countClicks: boolean;
}
