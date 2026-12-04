export interface CloudHour {
  readonly time: Date;
  readonly cloudCover: number;
}

export interface NightForecast {
  readonly sunset: Date;
  readonly sunrise: Date;
  readonly hours: readonly CloudHour[];
  readonly averageCloudCover: number;
  readonly clearestHour: CloudHour | null;
}
