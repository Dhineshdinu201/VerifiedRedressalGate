// src/app/core/complaint.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map, tap } from 'rxjs/operators';

export interface Complaint {
  id: string;
  subject: string;
  description: string;
  location: { lat: number; lng: number };
  status: string;
  submittedAt: string;
  lastUpdated: string;
  userId?: string;
  mediaUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ComplaintService {
  private readonly mockUrl = 'assets/mock-data/complaints.json';
  private complaintsSubject = new BehaviorSubject<Complaint[]>([]);
  public complaints$ = this.complaintsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadComplaints();
  }

  // Load initial data from JSON
  private loadComplaints(): void {
    this.http.get<Complaint[]>(this.mockUrl).subscribe(data => {
      // Optionally load from localStorage if you want persistence across reloads
      const saved = localStorage.getItem('complaints');
      if (saved) {
        this.complaintsSubject.next(JSON.parse(saved));
      } else {
        this.complaintsSubject.next(data);
      }
    });
  }

  // Get all complaints
  getComplaints(): Observable<Complaint[]> {
    return this.complaints$;
  }

  // Get complaint by ID
  getComplaintById(id: string): Observable<Complaint | undefined> {
    return this.complaints$.pipe(
      map(complaints => complaints.find(c => c.id === id))
    );
  }

  // Add new complaint
  addComplaint(complaint: Omit<Complaint, 'id'>): void {
    const complaints = this.complaintsSubject.value;
    const newId = `C${(complaints.length + 1).toString().padStart(3, '0')}`;
    const newComplaint: Complaint = {
      ...complaint,
      id: newId,
      submittedAt: new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };
    const updated = [newComplaint, ...complaints];
    this.updateComplaints(updated);
  }

  // Update complaint status (or any field)
  updateComplaint(id: string, updates: Partial<Complaint>): void {
    const complaints = this.complaintsSubject.value;
    const updated = complaints.map(c =>
      c.id === id ? { ...c, ...updates, lastUpdated: new Date().toISOString() } : c
    );
    this.updateComplaints(updated);
  }

  // Delete complaint (optional)
  deleteComplaint(id: string): void {
    const updated = this.complaintsSubject.value.filter(c => c.id !== id);
    this.updateComplaints(updated);
  }

  // PRIVATE: Update internal state + persist to localStorage
  private updateComplaints(complaints: Complaint[]): void {
    this.complaintsSubject.next(complaints);
    // Persist to localStorage (optional but recommended for school demo)
    localStorage.setItem('complaints', JSON.stringify(complaints));
  }
}