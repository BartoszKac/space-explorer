export interface GalleryImage {
  readonly nasaId: string;
  readonly title: string;
  readonly description: string | null;
  readonly center: string | null;
  readonly author: string | null;
  readonly createdAt: string;
  readonly keywords: readonly string[];
  readonly previewUrl: string;
  readonly fullUrl: string;
}

export interface GallerySearchResult {
  readonly query: string;
  readonly page: number;
  readonly pageSize: number;
  readonly totalHits: number;
  readonly images: readonly GalleryImage[];
}
