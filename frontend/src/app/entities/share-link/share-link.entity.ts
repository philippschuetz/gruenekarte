export interface ShareLinkEntity {
  id: number;
  shareToken: string;
  name: string;
  latitude: number;
  longitude: number;
  zoom: number;
  tagIds: number[];
  countClicks: boolean;
  clicksCount: number;
}
