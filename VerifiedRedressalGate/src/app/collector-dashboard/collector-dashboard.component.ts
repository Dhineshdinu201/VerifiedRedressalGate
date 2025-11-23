// src/app/collector/collector-dashboard.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Complaint, ComplaintService } from '../complaint.service';

@Component({
  selector: 'app-collector-dashboard',
  templateUrl: './collector-dashboard.component.html',
  styleUrls: ['./collector-dashboard.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    MatFormFieldModule,
    MatInputModule
  ]
})
export class CollectorDashboardComponent implements OnInit {
  alertForm: FormGroup;
  collectorMessage = 'Welcome! Monitor grievances and send public alerts.';

  // Mock complaints (same as Admin, but read-only for Collector)
  complaints: any[] = [
    {
      id: 'C001',
      subject: 'Broken Street Light',
      location: { lat: 12.9716, lng: 77.5946 },
      submittedAt: new Date('2025-11-01'),
      lastUpdated: new Date('2025-11-01'),
      status: 'Forwarded to Admin',
      assignedTo: 'Admin Team A'
    },
    {
      id: 'C002',
      subject: 'Garbage Not Collected',
      location: { lat: 12.9720, lng: 77.5950 },
      submittedAt: new Date('2025-10-10'),
      lastUpdated: new Date('2025-10-10'), // >15 days → RED FLAG
      status: 'Budgeting',
      assignedTo: 'Admin Team B'
    },
    {
      id: 'C003',
      subject: 'Pothole Repair',
      location: { lat: 12.9725, lng: 77.5960 },
      submittedAt: new Date('2025-11-20'),
      lastUpdated: new Date('2025-11-22'),
      status: 'Done',
      assignedTo: 'Admin Team A'
    }
  ];

  panchayatReport = {
    totalComplaints: 24,
    verifiedComplaints: 18,
    pendingVerification: 6
  };

  adminReport = {
    totalAssigned: 24,
    completed: 18,
    overdue: 2,
    inProgress: 4
  };

  constructor(private fb: FormBuilder, private snackBar: MatSnackBar,private complaintService:ComplaintService) {
    this.alertForm = this.fb.group({
      message: ['']
    });
  }

  ngOnInit(): void {
    // Load complaints
    this.complaintService.getComplaints().subscribe(complaints => {
      this.complaints = complaints;
      this.generateReports(complaints);
    });

    // Load saved collector message (from localStorage)
    const savedMsg = localStorage.getItem('collectorMessage');
    if (savedMsg) {
      this.collectorMessage = savedMsg;
    }
  }

  // Get red-flagged complaints
  get redFlaggedComplaints() {
    const fifteenDaysAgo = new Date();
    fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);
    return this.complaints.filter(c => 
      new Date(c.lastUpdated) < fifteenDaysAgo && c.status !== 'Done'
    );
  }

  // Send public alert
  sendAlert() {
    const msg = this.alertForm.get('message')?.value;
    if (msg.trim()) {
      this.collectorMessage = msg;
      localStorage.setItem('collectorMessage',msg);
      this.alertForm.reset();
      this.snackBar.open('📢 Alert sent to public!', 'Close', { duration: 3000 });
    }
  }

    // Generate performance reports
  private generateReports(complaints: Complaint[]): void {
    // Panchayat Report
    this.panchayatReport.totalComplaints = complaints.length;
    this.panchayatReport.verifiedComplaints = complaints.filter(c => 
      c.status === 'Verified & Closed'
    ).length;
    this.panchayatReport.pendingVerification = complaints.filter(c => 
      c.status === 'Done'
    ).length;

    // Admin Report
    this.adminReport.totalAssigned = complaints.length;
    this.adminReport.completed = complaints.filter(c => 
      c.status === 'Verified & Closed' || c.status === 'Done'
    ).length;
    this.adminReport.overdue = this.redFlaggedComplaints.length;
    this.adminReport.inProgress = complaints.filter(c => 
      !['Done', 'Verified & Closed'].includes(c.status)
    ).length;
  }


  trackByFn(index: number, item: any): string {
    return item.id;
  }
}