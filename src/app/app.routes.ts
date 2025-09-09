import { Routes } from '@angular/router';
import {TimeZonesComponent} from './something/time-zones.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'time-zones', component: TimeZonesComponent
  }
];
