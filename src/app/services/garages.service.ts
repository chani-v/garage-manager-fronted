import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Garage } from '../module/garage.model';

@Injectable({
  providedIn: 'root'
})
export class GaragesService {

  private baseUrl = 'https://localhost:55982/api/garages';

  constructor(private http: HttpClient) {}

  getGovernmentGarages(): Observable<Garage[]> {
    return this.http.get<Garage[]>(`${this.baseUrl}/government`);
  }

  getSavedGarages(): Observable<Garage[]> {
    return this.http.get<Garage[]>(`${this.baseUrl}/saved`);
  }

  addGarages(garages: Garage[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/add`, garages);
  }
}
