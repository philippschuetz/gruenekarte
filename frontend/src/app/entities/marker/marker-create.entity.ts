export interface MarkerCreateEntity {
  name: string;
  description: string;
  url: string | null;
  latitude: number;
  longitude: number;
  tagIds: number[];
}
