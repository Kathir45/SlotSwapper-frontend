import { useState, useEffect } from 'react';
import { eventAPI } from '../api/client';
import { Event, EventStatus } from '../types';
import { exportToCSV, exportToJSON, exportToICS } from '../utils/exportUtils';
import { useToast } from '../components/ToastProvider';
import { useConfirm } from '../components/ConfirmProvider';
import './Dashboard.css';

function Dashboard() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    startTime: '',
    endTime: '',
  });
  const toast = useToast();
  const confirm = useConfirm();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const data = await eventAPI.getMyEvents();
      setEvents(data);
      setError('');
    } catch (err: any) {
      setError('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await eventAPI.createEvent(
        newEvent.title,
        newEvent.startTime,
        newEvent.endTime
      );
      setShowModal(false);
      setNewEvent({ title: '', startTime: '', endTime: '' });
      fetchEvents();
      toast.success('Event created successfully');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to create event');
    }
  };

  const handleToggleSwappable = async (event: Event) => {
    if (event.status === EventStatus.SWAP_PENDING) {
      toast.warning('Cannot change status while event is in a pending swap');
      return;
    }

    const newStatus =
      event.status === EventStatus.SWAPPABLE
        ? EventStatus.BUSY
        : EventStatus.SWAPPABLE;

    try {
      await eventAPI.updateEvent(event.id, { status: newStatus });
      fetchEvents();
      toast.success('Event status updated');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to update event');
    }
  };

  const handleDeleteEvent = async (id: string) => {
    const confirmed = await confirm.confirm({
      variant: 'danger',
      title: 'Delete Event?',
      message: 'Are you sure you want to delete this event? This action cannot be undone.',
      confirmText: 'Delete',
      cancelText: 'Cancel',
    });

    if (!confirmed) return;

    try {
      await eventAPI.deleteEvent(id);
      fetchEvents();
      toast.success('Event deleted successfully');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to delete event');
    }
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  const getStatusBadgeClass = (status: EventStatus) => {
    switch (status) {
      case EventStatus.BUSY:
        return 'badge-busy';
      case EventStatus.SWAPPABLE:
        return 'badge-swappable';
      case EventStatus.SWAP_PENDING:
        return 'badge-pending';
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading your events...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h1>My Calendar</h1>
        <div className="header-actions">
          {events.length > 0 && (
            <div className="export-dropdown">
              <button className="btn btn-secondary">📥 Export</button>
              <div className="dropdown-content">
                <button onClick={() => exportToCSV(events)}>Export as CSV</button>
                <button onClick={() => exportToJSON(events)}>Export as JSON</button>
                <button onClick={() => exportToICS(events)}>Export as ICS (Calendar)</button>
              </div>
            </div>
          )}
          <button onClick={() => setShowModal(true)} className="btn btn-primary">
            + Create Event
          </button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {events.length === 0 ? (
        <div className="empty-state">
          <h2>No events yet</h2>
          <p>Create your first event to get started!</p>
        </div>
      ) : (
        <div className="events-grid">
          {events.map((event) => (
            <div key={event.id} className="event-card card">
              <div className="event-header">
                <h3>{event.title}</h3>
                <span className={`badge ${getStatusBadgeClass(event.status)}`}>
                  {event.status}
                </span>
              </div>
              <div className="event-time">
                <p>
                  <strong>Start:</strong> {formatDateTime(event.startTime)}
                </p>
                <p>
                  <strong>End:</strong> {formatDateTime(event.endTime)}
                </p>
              </div>
              <div className="event-actions">
                <button
                  onClick={() => handleToggleSwappable(event)}
                  className={`btn ${
                    event.status === EventStatus.SWAPPABLE
                      ? 'btn-secondary'
                      : 'btn-success'
                  }`}
                  disabled={event.status === EventStatus.SWAP_PENDING}
                >
                  {event.status === EventStatus.SWAPPABLE
                    ? 'Mark as Busy'
                    : 'Make Swappable'}
                </button>
                <button
                  onClick={() => handleDeleteEvent(event.id)}
                  className="btn btn-danger"
                  disabled={event.status === EventStatus.SWAP_PENDING}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create New Event</h2>
            <form onSubmit={handleCreateEvent}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>Start Time</label>
                <input
                  type="datetime-local"
                  value={newEvent.startTime}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, startTime: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label>End Time</label>
                <input
                  type="datetime-local"
                  value={newEvent.endTime}
                  onChange={(e) =>
                    setNewEvent({ ...newEvent, endTime: e.target.value })
                  }
                  required
                />
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
