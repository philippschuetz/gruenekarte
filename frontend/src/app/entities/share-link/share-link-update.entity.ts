export interface ShareLinkUpdateEntity {
  name: string;
  latitude: number;
  longitude: number;
  zoom: number;
  tagIds: number[];
  countClicks: boolean;
}
