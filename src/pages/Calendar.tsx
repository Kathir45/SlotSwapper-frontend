import { useState, useEffect, useMemo, useCallback } from 'react';
import { Calendar as BigCalendar, momentLocalizer, View, Views } from 'react-big-calendar';
import moment from 'moment';
import { eventAPI, googleCalendarAPI } from '../api/client';
import { Event, EventStatus } from '../types';
import { useToast } from '../components/ToastProvider';
import { useConfirm } from '../components/ConfirmProvider';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import './Calendar.css';

const localizer = momentLocalizer(moment);

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  resource: Event;
}

function Calendar() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [view, setView] = useState<View>(Views.WEEK);
  const [date, setDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [googleConnected, setGoogleConnected] = useState(false);
  const [exporting, setExporting] = useState(false);
  const toast = useToast();
  const confirm = useConfirm();

  useEffect(() => {
    fetchEvents();
    checkGoogleStatus();
  }, []);

  const checkGoogleStatus = async () => {
    try {
      const status = await googleCalendarAPI.getStatus();
      setGoogleConnected(status.connected);
    } catch (err) {
      console.error('Failed to check Google Calendar status:', err);
    }
  };

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await eventAPI.getMyEvents();
      setEvents(data);
      setError('');
    } catch (err: any) {
      setError('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  // Convert events to calendar format
  const calendarEvents: CalendarEvent[] = useMemo(() => {
    return events.map(event => ({
      id: event.id,
      title: event.title,
      start: new Date(event.startTime),
      end: new Date(event.endTime),
      resource: event,
    }));
  }, [events]);

  // Style events based on status
  const eventStyleGetter = useCallback((event: CalendarEvent) => {
    const status = event.resource.status;
    let backgroundColor = '#3498db';
    
    if (status === EventStatus.BUSY) {
      backgroundColor = '#e74c3c';
    } else if (status === EventStatus.SWAPPABLE) {
      backgroundColor = '#2ecc71';
    } else if (status === EventStatus.SWAP_PENDING) {
      backgroundColor = '#f39c12';
    }

    return {
      style: {
        backgroundColor,
        borderRadius: '5px',
        opacity: 0.8,
        color: 'white',
        border: 'none',
        display: 'block',
      },
    };
  }, []);

  const handleSelectEvent = useCallback((event: CalendarEvent) => {
    setSelectedEvent(event.resource);
    setShowModal(true);
  }, []);

  const handleToggleSwappable = async () => {
    if (!selectedEvent) return;

    if (selectedEvent.status === EventStatus.SWAP_PENDING) {
      toast.warning('Cannot change status while event is in a pending swap');
      return;
    }

    const newStatus =
      selectedEvent.status === EventStatus.SWAPPABLE
        ? EventStatus.BUSY
        : EventStatus.SWAPPABLE;

    try {
      await eventAPI.updateEvent(selectedEvent.id, { status: newStatus });
      await fetchEvents();
      setShowModal(false);
      toast.success('Event status updated');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to update event');
    }
  };

  const handleDeleteEvent = async () => {
    if (!selectedEvent) return;

    if (selectedEvent.status === EventStatus.SWAP_PENDING) {
      toast.warning('Cannot delete event while it is in a pending swap');
      return;
    }

    const confirmed = await confirm.confirm({
      variant: 'danger',
      title: 'Delete Event?',
      message: 'Are you sure you want to delete this event? This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
    });

    if (!confirmed) return;

    try {
      await eventAPI.deleteEvent(selectedEvent.id);
      await fetchEvents();
      setShowModal(false);
      toast.success('Event deleted successfully');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to delete event');
    }
  };

  const handleExportToGoogle = async () => {
    if (!selectedEvent) return;

    setExporting(true);
    try {
      await googleCalendarAPI.exportEvent(selectedEvent.id);
      toast.success('Event exported to Google Calendar successfully!');
      await fetchEvents();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to export to Google Calendar');
    } finally {
      setExporting(false);
    }
  };

  const handleSyncToGoogle = async () => {
    if (!selectedEvent) return;

    setExporting(true);
    try {
      await googleCalendarAPI.syncEvent(selectedEvent.id);
      toast.success('Event synced to Google Calendar successfully!');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to sync to Google Calendar');
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="calendar-page">
        <div className="loading">Loading calendar...</div>
      </div>
    );
  }

  return (
    <div className="calendar-page">
      <div className="calendar-header">
        <h1>📅 My Calendar</h1>
        <div className="calendar-legend">
          <span className="legend-item busy">
            <span className="legend-color"></span> Busy
          </span>
          <span className="legend-item swappable">
            <span className="legend-color"></span> Swappable
          </span>
          <span className="legend-item pending">
            <span className="legend-color"></span> Pending Swap
          </span>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="calendar-container">
        <BigCalendar
          localizer={localizer}
          events={calendarEvents}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
          view={view}
          onView={setView}
          date={date}
          onNavigate={setDate}
          eventPropGetter={eventStyleGetter}
          onSelectEvent={handleSelectEvent}
          views={[Views.MONTH, Views.WEEK, Views.DAY, Views.AGENDA]}
          popup
          selectable
        />
      </div>

      {/* Event Details Modal */}
      {showModal && selectedEvent && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedEvent.title}</h2>
              <button className="close-btn" onClick={() => setShowModal(false)}>
                ×
              </button>
            </div>

            <div className="modal-body">
              <div className="detail-row">
                <span className="detail-label">Start:</span>
                <span className="detail-value">
                  {new Date(selectedEvent.startTime).toLocaleString()}
                </span>
              </div>

              <div className="detail-row">
                <span className="detail-label">End:</span>
                <span className="detail-value">
                  {new Date(selectedEvent.endTime).toLocaleString()}
                </span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <span className={`status-badge badge-${selectedEvent.status.toLowerCase()}`}>
                  {selectedEvent.status}
                </span>
              </div>

              <div className="detail-row">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">
                  {Math.round(
                    (new Date(selectedEvent.endTime).getTime() -
                      new Date(selectedEvent.startTime).getTime()) /
                      (1000 * 60)
                  )}{' '}
                  minutes
                </span>
              </div>
            </div>

            <div className="modal-actions">
              {selectedEvent.status !== EventStatus.SWAP_PENDING && (
                <button className="btn btn-primary" onClick={handleToggleSwappable}>
                  {selectedEvent.status === EventStatus.SWAPPABLE
                    ? '🔒 Mark as Busy'
                    : '🔄 Make Swappable'}
                </button>
              )}
              
              {googleConnected && (
                <>
                  {!selectedEvent.googleEventId ? (
                    <button 
                      className="btn btn-success" 
                      onClick={handleExportToGoogle}
                      disabled={exporting}
                    >
                      {exporting ? 'Exporting...' : '📤 Export to Google Calendar'}
                    </button>
                  ) : (
                    <button 
                      className="btn btn-success" 
                      onClick={handleSyncToGoogle}
                      disabled={exporting}
                    >
                      {exporting ? 'Syncing...' : '🔄 Sync to Google Calendar'}
                    </button>
                  )}
                </>
              )}
              
              <button className="btn btn-danger" onClick={handleDeleteEvent}>
                🗑️ Delete Event
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Calendar;
