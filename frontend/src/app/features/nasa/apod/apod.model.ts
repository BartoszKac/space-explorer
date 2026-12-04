export type ApodMediaType = 'image' | 'video' | 'other';

export interface Apod {
  readonly date: string;
  readonly title: string;
  readonly explanation: string;
  readonly url: string | null;
  readonly hdUrl: string | null;
  readonly mediaType: ApodMediaType;
  readonly copyright: string | null;
}
