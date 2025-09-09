  export class TimeZone {
    "countryCode": string;
    "countryName": string;
    "zoneName": string;
    "gmtOffset": number;
    "timestamp": number;
}

export class TimeZoneResponse {
  "status": string;
  "message": string;
  "zones": Array<TimeZone>;
}

export class TimeZoneInfo {
  "status": string;
  "message": string;
  "countryCode": string;
  "countryName": string;
  "regionName": string;
  "cityName": string;
  "zoneName": string;
  "abbreviation": string;
  "gmtOffset": number;
  "dst": string;
  "zoneStart": number;
  "zoneEnd": number;
  "nextAbbreviation": string;
  "timestamp": number;
  "formatted": string // DateTime formatted as string

}
