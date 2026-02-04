export interface Banner {
  id: number;
  title: string;
  image_url: string;
  link: string;
}

export interface BannerApiResponse {
  image_url: string;
  success: boolean;
  data: Banner[];
}
