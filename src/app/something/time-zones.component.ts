import {Component, OnDestroy, OnInit} from '@angular/core';
import {ApiService} from '../../services/api.service';
import {TimeZone} from '../models/time-zone.model';
import {FormsModule} from '@angular/forms';
import {catchError, EMPTY, filter, interval, startWith, Subscription, switchMap} from 'rxjs';

@Component({
  selector: 'app-time-zones',
  imports: [
    FormsModule
  ],
  templateUrl: './time-zones.component.html',
  styleUrl: './time-zones.component.css'
})
export class TimeZonesComponent implements OnInit, OnDestroy {

  timeZones:TimeZone[] = [];

  protected selectedTimeZone: String = "";

  timezoneSubscription: Subscription | undefined;

  currentDisplayTime: String = "";

  constructor(private api: ApiService) {
    this.timeZones = new Array<TimeZone>();
  }

  ngOnInit() {
    this.api.getTimeZones().subscribe(data => {
      if(data.status !== 'OK'){
        console.warn("The server returned an error:");
      }

      if(data.zones.length === 0){
        console.warn("No time zones returned from API");
      }

      this.timeZones = data.zones ?? [];
    });
  }

  onTimeZoneChange($event: Event) {
    console.log($event, this.selectedTimeZone);
    console.log(this.selectedTimeZone);

    this.timezoneSubscription = interval(5000).pipe(
      startWith(0),
      filter(() => !!this.selectedTimeZone),
      switchMap(() =>
        this.api.getTimeForTimeZone(this.selectedTimeZone!).pipe(
          catchError(err => {
            console.error('Time API error:', err.status, err.message || err);
            return EMPTY; // Ignore and continue
          })
        )
      )
    ).subscribe(data => {
      this.currentDisplayTime = data.formatted;
    });
  }

  ngOnDestroy(): void {
    this.timezoneSubscription?.unsubscribe();
  }
}

