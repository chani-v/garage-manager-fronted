import { Component } from '@angular/core';
import { GaragesComponent } from './pages/garages/garages.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GaragesComponent],
  template: `<app-garages></app-garages>`,
})
export class AppComponent {}
