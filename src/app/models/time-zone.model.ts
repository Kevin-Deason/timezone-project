  export class TimeZone {
    "countryCode": String;
    "countryName": String;
    "zoneName": String;
    "gmtOffset": number;
    "timestamp": number;
}

export class TimeZoneResponse {
  "status": String;
  "message": String;
  "zones": Array<TimeZone>;
}

export class TimeZoneInfo {
  "status": String;
  "message": String;
  "countryCode": String;
  "countryName": String;
  "regionName": String;
  "cityName": String;
  "zoneName": String;
  "abbreviation": String;
  "gmtOffset": number;
  "dst": String;
  "zoneStart": Number;
  "zoneEnd": Number;
  "nextAbbreviation": String;
  "timestamp": Number;
  "formatted": String // DateTime formatted as string

}
