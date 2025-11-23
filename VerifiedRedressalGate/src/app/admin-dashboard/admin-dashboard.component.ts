// src/app/admin/admin-dashboard.component.ts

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
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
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
export class AdminDashboardComponent implements OnInit {
  // Mock complaints (from public → panchayat → admin)
  complaints: any[] = [
    {
      id: 'C001',
      subject: 'Broken Street Light',
      description: 'Near temple junction',
      location: { lat: 12.9716, lng: 77.5946 },
      submittedAt: new Date('2025-11-01'),
      lastUpdated: new Date('2025-11-01'),
      status: 'Forwarded to Admin', // Initial state from panchayat
      history: ['Registered', 'Forwarded to Admin']
    },
    {
      id: 'C002',
      subject: 'Garbage Not Collected',
      description: 'Behind school',
      location: { lat: 12.9720, lng: 77.5950 },
      submittedAt: new Date('2025-10-10'),
      lastUpdated: new Date('2025-11-05'), // >15 days ago → RED FLAG
      status: 'Budgeting',
      history: ['Registered', 'Forwarded to Admin', 'Budgeting']
    }
  ];

  // Status workflow (in order)
  readonly statusSteps = [
    'Registered',
    'Budgeting',
    'Work Order',
    'Under Process',
    'About to Finish',
    'Done'
  ];

  constructor(private snackBar: MatSnackBar,private complaintService: ComplaintService) {}

  ngOnInit(): void {
     this.complaintService.getComplaints().subscribe(complaints => {
    this.complaints = complaints;
  });
  }

  // Get next status
  getNextStatus(current: string): string | null {
    const idx = this.statusSteps.indexOf(current);
    return idx !== -1 && idx < this.statusSteps.length - 1
      ? this.statusSteps[idx + 1]
      : null;
  }

  // Update complaint status
  updateStatus(complaint: Complaint): void {
    const next = this.getNextStatus(complaint.status);
    if (next) {
      this.complaintService.updateComplaint(complaint.id, { status: next });
      this.snackBar.open(`✅ Status: ${next}`, 'Close', { duration: 2000 });
    }
  }

  // Check if complaint is red-flagged (>15 days without update)
  isRedFlagged(complaint: any): boolean {
    const fifteenDaysAgo = new Date();
    fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);
    return new Date(complaint.lastUpdated) < fifteenDaysAgo && complaint.status !== 'Done';
  }

  get hasRedFlaggedComplaints(): boolean {
  return this.complaints.some(complaint => this.isRedFlagged(complaint));
}

  // Mock: Add a new scheme
  addScheme() {
    this.snackBar.open('💡 Scheme added successfully!', 'Close', { duration: 2000 });
  }

   trackByFn(index: number, item: any): string {
    return item.id;
  }
}