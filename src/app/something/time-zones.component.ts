import {Component, OnInit} from '@angular/core';
import {ApiService} from '../../services/api.service';
import {TimeZone} from '../models/time-zone.model';
import {NgForOf, NgIf} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-time-zones',
  imports: [
    NgForOf,
    NgIf,
    FormsModule
  ],
  templateUrl: './time-zones.component.html',
  styleUrl: './time-zones.component.css'
})
export class TimeZonesComponent implements OnInit {

  timeZones:TimeZone[] | undefined = [];

  private selectedTimeZone: any;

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

  // getTimezoneByRegion(region: String){
  //   if(region === ''){
  //     console.warn('No region selected');
  //     return;
  //   }
  //   this.api.getTimeForTimeZone(region).subscribe(data => {
  //     this.selectedTimeZone = data;
  //   });
  // }
}

