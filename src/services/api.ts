import { Contact, Meeting, MeetingSearchParams } from '@/types';

const API_BASE_URL = 'http://localhost:8080/api';

// Helper function to safely parse time
const safeParseTime = (timeStr: string | null | undefined, dateStr: string | null | undefined): string => {
  if (!timeStr) return '';
  if (!dateStr) return timeStr;
  
  // If already in ISO format, return as-is
  if (timeStr.includes('T')) return timeStr;
  
  // Format time consistently
  let formattedTime = timeStr;
  if (formattedTime.split(':').length === 2) {
    formattedTime += ':00'; // Add seconds if missing
  }
  
  return `${dateStr}T${formattedTime}`;
};

// Updated toFrontendMeeting function
const toFrontendMeeting = (backendMeeting: any): Meeting => {
  const date = backendMeeting.date || '';
  
  return {
    id: backendMeeting.id,
    title: backendMeeting.title,
    description: backendMeeting.description,
    location: backendMeeting.Location || backendMeeting.location,
    startTime: safeParseTime(
      backendMeeting.StartTime || backendMeeting.startTime, 
      date
    ),
    endTime: safeParseTime(
      backendMeeting.endTime, 
      date
    )
  };
};
// Helper to convert frontend meeting to backend format
const toBackendMeeting = (meeting: Meeting) => {
  const start = meeting.startTime ? new Date(meeting.startTime) : null;
  const end = meeting.endTime ? new Date(meeting.endTime) : null;
  
  return {
    title: meeting.title,
    description: meeting.description,
    location: meeting.location,
    date: start ? start.toISOString().split('T')[0] : '',
    StartTime: start ? start.toTimeString().split(' ')[0].substring(0, 8) : '',
    endTime: end ? end.toTimeString().split(' ')[0].substring(0, 8) : ''
  };
};

// Contact API functions
export const contactAPI = {
  getContacts: async (params?: { 
    name?: string; 
    email?: string; 
    phone?: string 
  }): Promise<Contact[]> => {
    const url = new URL(`${API_BASE_URL}/contacts`);
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value) url.searchParams.append(key, value);
      });
    }
    
    const response = await fetch(url.toString());
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch contacts: ${response.status} - ${errorText}`);
    }
    return response.json();
  },

  createContact: async (contact: Omit<Contact, 'id'>): Promise<Contact> => {
    if (!contact.name?.trim()) throw new Error('Name is required');
    if (!contact.email?.trim()) throw new Error('Email is required');
    if (!contact.phone?.trim()) throw new Error('Phone is required');
    if (!contact.address?.trim()) throw new Error('Address is required');

    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...contact,
        name: contact.name.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
        address: contact.address.trim(),
      }),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create contact: ${response.status} - ${errorText}`);
    }
    return response.json();
  },

  updateContact: async (id: string, contact: Partial<Contact>): Promise<Contact> => {
    if (!id?.trim()) throw new Error('Contact ID is required');
    
    const updateData: Record<string, string> = {};
    if (contact.name?.trim()) updateData.name = contact.name.trim();
    if (contact.email?.trim()) updateData.email = contact.email.trim();
    if (contact.phone?.trim()) updateData.phone = contact.phone.trim();
    if (contact.address?.trim()) updateData.address = contact.address.trim();

    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updateData),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to update contact: ${response.status} - ${errorText}`);
    }
    return response.json();
  },

  deleteContact: async (id: string): Promise<void> => {
    if (!id?.trim()) throw new Error('Contact ID is required');
    
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to delete contact: ${response.status} - ${errorText}`);
    }
  },
};

// Meeting API functions
export const meetingAPI = {
  searchMeetings: async (params: MeetingSearchParams = {}): Promise<Meeting[]> => {
    const url = new URL(`${API_BASE_URL}/meetings/search`);
    
    // Map parameters to backend names
    if (params.startDate) url.searchParams.append('date', params.startDate);
    if (params.title) url.searchParams.append('title', params.title);
    if (params.location) url.searchParams.append('location', params.location);
    if (params.timeRangeStart) url.searchParams.append('timeRangeStart', params.timeRangeStart);
    if (params.timeRangeEnd) url.searchParams.append('timeRangeEnd', params.timeRangeEnd);

    const response = await fetch(url.toString());
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to search meetings: ${response.status} - ${errorText}`);
    }
    
    const backendMeetings = await response.json();
    return backendMeetings.map(toFrontendMeeting);
  },

  createMeeting: async (meeting: Omit<Meeting, 'id'>): Promise<Meeting> => {
    if (!meeting.title?.trim()) throw new Error('Title is required');
    if (!meeting.description?.trim()) throw new Error('Description is required');
    if (!meeting.startTime?.trim()) throw new Error('Start time is required');
    if (!meeting.endTime?.trim()) throw new Error('End time is required');
    if (!meeting.location?.trim()) throw new Error('Location is required');

    const backendMeeting = toBackendMeeting(meeting);
    
    const response = await fetch(`${API_BASE_URL}/meetings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(backendMeeting),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create meeting: ${response.status} - ${errorText}`);
    }
    
    const createdMeeting = await response.json();
    return toFrontendMeeting(createdMeeting);
  },

  updateMeeting: async (id: string, meeting: Partial<Meeting>): Promise<Meeting> => {
    if (!id?.trim()) throw new Error('Meeting ID is required');
    
    // For update, only send changed fields
    const backendMeeting = toBackendMeeting(meeting as Meeting);
    const cleanMeeting: Record<string, any> = {};
    
    // Only include defined properties
    Object.keys(backendMeeting).forEach(key => {
      if (backendMeeting[key as keyof typeof backendMeeting] !== undefined) {
        cleanMeeting[key] = backendMeeting[key as keyof typeof backendMeeting];
      }
    });

    const response = await fetch(`${API_BASE_URL}/meetings/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cleanMeeting),
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to update meeting: ${response.status} - ${errorText}`);
    }
    
    const updatedMeeting = await response.json();
    return toFrontendMeeting(updatedMeeting);
  },

  deleteMeeting: async (id: string): Promise<void> => {
    if (!id?.trim()) throw new Error('Meeting ID is required');
    
    const response = await fetch(`${API_BASE_URL}/meetings/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to delete meeting: ${response.status} - ${errorText}`);
    }
  },

  getTodaysReminders: async (): Promise<Meeting[]> => {
    const response = await fetch(`${API_BASE_URL}/reminders`);
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch reminders: ${response.status} - ${errorText}`);
    }
    
    const backendMeetings = await response.json();
    return backendMeetings.map(toFrontendMeeting);
  },
};