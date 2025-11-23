// src/app/public/public-dashboard.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NgIf, NgFor } from '@angular/common';

// Angular Material
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { Complaint, ComplaintService } from '../complaint.service';
// Google Maps (if using AGM or plain JS API — we'll simulate map with instructions)
// For school demo, we'll use a placeholder + coordinate input

@Component({
  selector: 'app-public-dashboard',
  templateUrl: './public-dashboard.component.html',
  styleUrls: ['./public-dashboard.component.css'],
  standalone: true,
  imports: [
    CommonModule,

    // Reactive Forms
    ReactiveFormsModule,

    // Material Modules
    MatToolbarModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule
  ]
})
export class PublicDashboardComponent implements OnInit {
  collectorMessage = 'New water supply scheme launched! Apply before Dec 31.';
  complaintForm: FormGroup;
  complaints: any[] = [
    {
      id: 'C001',
      subject: 'Broken Street Light',
      description: 'Near temple junction',
      status: 'Under Process',
      location: { lat: 12.9716, lng: 77.5946 },
      submittedAt: new Date('2025-11-10'),
      isSatisfied: null // null = not reviewed, false = unsatisfied
    },
    {
      id: 'C002',
      subject: 'Garbage Not Collected',
      description: 'Behind school for 5 days',
      status: 'Done',
      location: { lat: 12.9720, lng: 77.5950 },
      submittedAt: new Date('2025-10-25'),
      isSatisfied: false
    }
  ];
  selectedFileName: string | null = null;

  constructor(private fb: FormBuilder,private complaintService: ComplaintService) {
    this.complaintForm = this.fb.group({
      subject: [''],
      description: [''],
      mediaFile: [null],
      lat: [12.9716],   // Default: Bangalore
      lng: [77.5946]
    });
  }

  ngOnInit(): void {
    this.complaintService.getComplaints().subscribe(complaints => {
    this.complaints = complaints;
  });
  const savedMsg = localStorage.getItem('collectorMessage');
    if (savedMsg) {
      this.collectorMessage = savedMsg;
    }
  }

onFileChange(event: any) {
  const file = event.target.files[0];
  if (file) {
    this.selectedFileName = file.name;
    // Optional: store file for later (e.g., in a form control or service)
    console.log('Selected file:', file);
  } else {
    this.selectedFileName = null;
  }
}

onSubmitComplaint() {
  if (this.complaintForm.valid) {
    const newComplaint: Omit<Complaint, 'id'> = {
      subject: this.complaintForm.value.subject,
      description: this.complaintForm.value.description,
      location: {
        lat: +this.complaintForm.value.lat,
        lng: +this.complaintForm.value.lng
      },
      status: 'Registered',
      userId: 'public123',
      submittedAt: '',
      lastUpdated: ''
    };

    this.complaintService.addComplaint(newComplaint);
    alert('✅ Complaint submitted!');
  }
}

  reFileComplaint(complaint: any) {
    if (confirm('Are you sure you want to re-file this complaint?')) {
      complaint.status = 'Re-filed';
      complaint.submittedAt = new Date();
      alert('Complaint re-filed!');
    }
  }

  onMapClick(event: any) {
    // In real app: get lat/lng from map click
    // For demo: you can update form with user input
    console.log('Map clicked — in real app, update lat/lng');
  }
}