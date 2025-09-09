import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {TimeZoneInfo, TimeZoneResponse} from '../app/models/time-zone.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = 'https://api.timezonedb.com';

  constructor(private http: HttpClient) {}

  getTimeZones(): Observable<TimeZoneResponse> {
    return this.http.get<TimeZoneResponse>(`${this.baseUrl}/v2.1/list-time-zone?key=XWSLLPX5RMIZ&format=json`);
  }

  getTimeForTimeZone(timeZone: String): Observable<TimeZoneInfo> {
    return this.http.get<TimeZoneInfo>(`${this.baseUrl}/v2/get-time-zone?key=XWSLLPX5RMIZ&format=json&by=zone&zone=${timeZone}`);
  }
}

/*

{
    "status": "OK",
    "message": "",
    "countryCode": "GB",
    "countryName": "United Kingdom",
    "regionName": "",
    "cityName": "",
    "zoneName": "Europe\/London",
    "abbreviation": "BST",
    "gmtOffset": 3600,
    "dst": "1",
    "zoneStart": 1743296400,
    "zoneEnd": 1761440399,
    "nextAbbreviation": "GMT",
    "timestamp": 1757423567,
    "formatted": "2025-09-09 13:12:47"
}



Create a web app (feel free to use a boilerplate) to show the current time in one of Europe’s time zones. A user should be able to select a time zone from a list.
You can use the following API to get the list of time zones:
http://api.timezonedb.com/v2.1/list-time-zone?key=XWSLLPX5RMIZ&format=json



And this one to get the time in one of the time zones:
https://api.timezonedb.com/v2/get-time-zone?key=XWSLLPX5RMIZ&format=json&by=zone&zone=Europe/London
The time should update every 5 seconds.
Feel free to use your favourite search engine to look things up as you go.

*/
