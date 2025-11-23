export interface Complaint {
  id: string;
  subject: string;
  description: string;
  mediaUrl?: string; // path to file in assets or base64 (for simplicity)
  location: { lat: number; lng: number };
  status: 'Registered' | 'Budgeting' | 'Work Order' | 'Under Process' | 'About to Finish' | 'Done';
  submittedAt: Date;
  lastUpdated: Date;
  resolvedAt?: Date;
  panchayatVerified?: boolean;
  panchayatLocation?: { lat: number; lng: number };
  isSatisfied?: boolean;
}