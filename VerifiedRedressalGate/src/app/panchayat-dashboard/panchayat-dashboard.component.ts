// src/app/panchayat/panchayat-dashboard.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Complaint, ComplaintService } from '../complaint.service';

@Component({
  selector: 'app-panchayat-dashboard',
  templateUrl: './panchayat-dashboard.component.html',
  styleUrls: ['./panchayat-dashboard.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule
  ]
})
export class PanchayatDashboardComponent implements OnInit {
  complaints: any[] = [
    {
      id: 'C001',
      subject: 'Broken Street Light',
      description: 'Near temple junction',
      location: { lat: 12.9716, lng: 77.5946 },
      submittedAt: new Date('2025-11-10'),
      status: 'Registered', // Can be forwarded
      adminStatus: null,
      panchayatVerified: false,
      panchayatLocation: null
    },
    {
      id: 'C002',
      subject: 'Garbage Not Collected',
      description: 'Behind school',
      location: { lat: 12.9720, lng: 77.5950 },
      submittedAt: new Date('2025-10-25'),
      status: 'Under Process',
      adminStatus: 'Under Process',
      panchayatVerified: false,
      panchayatLocation: null
    },
    {
      id: 'C003',
      subject: 'Pothole on Main Road',
      description: 'Near bus stop',
      location: { lat: 12.9725, lng: 77.5960 },
      submittedAt: new Date('2025-11-20'),
      status: 'Done', // Admin marked as done → Panchayat can verify
      adminStatus: 'Done',
      panchayatVerified: false,
      panchayatLocation: null
    }
  ];

  constructor(private snackBar: MatSnackBar,private complaintService: ComplaintService) {}

  ngOnInit(): void {
     this.complaintService.getComplaints().subscribe(complaints => {
    this.complaints = complaints;
  });
  }

  // Simulate forwarding complaint to Admin
forwardToAdmin(complaint: Complaint) {
    this.complaintService.updateComplaint(complaint.id, { 
      status: 'Forwarded to Admin' 
    });
    this.snackBar.open('✅ Forwarded to Admin!', 'Close', { duration: 2000 });
  }

  // Simulate live verification (with location check)
    verifyCompletion(complaint: Complaint) {
    // 1. Simulate location check (must be within 15m)
    const currentLocation = { lat: 12.972501, lng: 77.596002 }; // mock GPS
    const distance = this.calculateDistance(
      complaint.location.lat,
      complaint.location.lng,
      currentLocation.lat,
      currentLocation.lng
    );

    if (distance > 15) {
      this.snackBar.open(`❌ Too far! (${Math.round(distance)}m)`, 'Close', { duration: 3000 });
      return;
    }

    // 2. Update status to "Verified & Closed"
    this.complaintService.updateComplaint(complaint.id, {
      status: 'Verified & Closed',
      location: currentLocation
    });
    this.snackBar.open('✅ Complaint verified!', 'Close', { duration: 2000 });
  }


  // Haversine formula to calculate distance in meters
  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3; // Earth radius in meters
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  // Get status badge color
  getStatusClass(status: string): string {
    if (status.includes('Done') || status.includes('Verified')) return 'status-done';
    if (status.includes('Forwarded')) return 'status-forwarded';
    return 'status-registered';
  }
}