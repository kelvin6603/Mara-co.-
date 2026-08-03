import { getAccessToken } from './firebase';

export async function addEventToCalendar(eventDetails: {
  summary: string;
  description: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
}) {
  const token = await getAccessToken();
  if (!token) throw new Error("No access token available for Google Calendar.");

  const event = {
    summary: eventDetails.summary,
    description: eventDetails.description,
    start: {
      date: eventDetails.startDate,
    },
    end: {
      date: eventDetails.endDate,
    },
  };

  const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(event),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(`Google Calendar API Error: ${errorData.error.message}`);
  }

  return await response.json();
}
