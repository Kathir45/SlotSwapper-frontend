import { Event } from '../types';

// Export events as CSV
export const exportToCSV = (events: Event[], filename: string = 'events.csv') => {
  const headers = ['Title', 'Start Time', 'End Time', 'Status'];
  const rows = events.map(event => [
    event.title,
    new Date(event.startTime).toLocaleString(),
    new Date(event.endTime).toLocaleString(),
    event.status,
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  downloadFile(csvContent, filename, 'text/csv');
};

// Export events as JSON
export const exportToJSON = (events: Event[], filename: string = 'events.json') => {
  const jsonContent = JSON.stringify(events, null, 2);
  downloadFile(jsonContent, filename, 'application/json');
};

// Export events as ICS (iCalendar format)
export const exportToICS = (events: Event[], filename: string = 'events.ics') => {
  const icsEvents = events.map(event => {
    const start = formatICSDate(new Date(event.startTime));
    const end = formatICSDate(new Date(event.endTime));
    const now = formatICSDate(new Date());
    const uid = `${event.id}@slotswapper.com`;

    return [
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${now}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${event.title}`,
      `DESCRIPTION:Status: ${event.status}`,
      `STATUS:${event.status === 'BUSY' ? 'CONFIRMED' : 'TENTATIVE'}`,
      'END:VEVENT',
    ].join('\r\n');
  }).join('\r\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SlotSwapper//Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    icsEvents,
    'END:VCALENDAR',
  ].join('\r\n');

  downloadFile(icsContent, filename, 'text/calendar');
};

// Helper function to format date for ICS
const formatICSDate = (date: Date): string => {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
};

// Helper function to trigger download
const downloadFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
