import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { GaragesService } from '../../services/garages.service';
import { Garage } from '../../module/garage.model';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-garages',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule,
    MatTableModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './garages.component.html',
  styleUrl: './garages.component.scss'
})
export class GaragesComponent implements OnInit {

  governmentGarages: Garage[] = [];

  savedGarages: Garage[] = [];

  selectedGarages: Garage[] = [];

  displayedColumns: string[] = ['name', 'city', 'address', 'phone'];

  loadingGovernment = false;
  loadingSaved = false;
  saving = false;

  constructor(private garagesService: GaragesService) {}

  ngOnInit(): void {
    this.loadGovernmentGarages();
    this.loadSavedGarages();
  }

  loadGovernmentGarages(): void {
    this.loadingGovernment = true;
    this.garagesService.getGovernmentGarages().subscribe({
      next: (data) => {
        this.governmentGarages = data;
        this.loadingGovernment = false;
      },
      error: () => {
        this.loadingGovernment = false;
      }
    });
  }

  loadSavedGarages(): void {
    this.loadingSaved = true;
    this.garagesService.getSavedGarages().subscribe({
      next: (data) => {
        this.savedGarages = data;
        this.loadingSaved = false;
      },
      error: () => {
        this.loadingSaved = false;
      }
    });
  }

  addSelectedGarages(): void {
    if (!this.selectedGarages || this.selectedGarages.length === 0) {
      return;
    }

    const toAdd: Garage[] = [];

    for (const g of this.selectedGarages) {
      const exists = this.savedGarages.some(s =>
        (g.externalId && s.externalId === g.externalId) ||
        (!g.externalId && s.name === g.name && s.city === g.city && s.address === g.address)
      );

      if (!exists) {
        toAdd.push(g);
      }
    }

    if (toAdd.length === 0) {
      return;
    }

    this.saving = true;
    this.garagesService.addGarages(toAdd).subscribe({
      next: () => {
        this.saving = false;
        this.selectedGarages = [];
        this.loadSavedGarages(); 
      },
      error: () => {
        this.saving = false;
      }
    });
  }
}
