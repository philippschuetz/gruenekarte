export interface MarkerEntity {
  id: number;
  name: string;
  description: string;
  url?: string;
  latitude: number;
  longitude: number;
  tagIds: number[]
}
