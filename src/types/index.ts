export interface Contact {
  id?: string;
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface Meeting {
  id?: string;
  title: string;
  description: string;
  startTime: string; // ISO string format
  endTime: string;   // ISO string format
  location: string;
  
  // Backend-specific fields (optional)
  date?: string;         // Backend field
  StartTime?: string;    // Backend field (HH:mm:ss)
  Location?: string;     // Backend field
}

export interface MeetingSearchParams {
  startDate?: string;    // Maps to backend 'date'
  title?: string;
  location?: string;
  timeRangeStart?: string;
  timeRangeEnd?: string;
}