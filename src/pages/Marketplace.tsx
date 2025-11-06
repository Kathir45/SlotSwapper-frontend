import { useState, useEffect } from 'react';
import { swapAPI, eventAPI, matchingAPI } from '../api/client';
import { Event, EventStatus } from '../types';
import { useToast } from '../components/ToastProvider';
import './Marketplace.css';

function Marketplace() {
  const [swappableSlots, setSwappableSlots] = useState<Event[]>([]);
  const [mySwappableSlots, setMySwappableSlots] = useState<Event[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSlot, setSelectedSlot] = useState<Event | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const toast = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [swappable, myEvents, suggestionsData] = await Promise.all([
        swapAPI.getSwappableSlots(),
        eventAPI.getMyEvents(),
        matchingAPI.getSwapSuggestions(5).catch(() => ({ suggestions: [] })),
      ]);
      setSwappableSlots(swappable);
      setMySwappableSlots(
        myEvents.filter((e) => e.status === EventStatus.SWAPPABLE)
      );
      setRecommendations(suggestionsData.suggestions || []);
      setError('');
    } catch (err: any) {
      setError('Failed to load marketplace data');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestSwap = (slot: Event) => {
    if (mySwappableSlots.length === 0) {
      toast.warning('You need to have at least one swappable slot to request a swap');
      return;
    }
    setSelectedSlot(slot);
    setShowModal(true);
  };

  const handleConfirmSwap = async (mySlotId: string) => {
    if (!selectedSlot) return;

    try {
      await swapAPI.createSwapRequest(mySlotId, selectedSlot.id);
      toast.success('Swap request sent successfully!');
      setShowModal(false);
      setSelectedSlot(null);
      fetchData();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to create swap request');
    }
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading marketplace...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="marketplace-header">
        <h1>Marketplace</h1>
        <p>Browse and request swaps for available time slots</p>
      </div>

      {error && <div className="error">{error}</div>}

      {/* Smart Recommendations Section */}
      {recommendations.length > 0 && (
        <div className="recommendations-section">
          <div className="section-header">
            <h2>🎯 Smart Recommendations</h2>
            <button 
              className="toggle-btn"
              onClick={() => setShowRecommendations(!showRecommendations)}
            >
              {showRecommendations ? 'Hide' : 'Show'} ({recommendations.length})
            </button>
          </div>
          
          {showRecommendations && (
            <div className="recommendations-grid">
              {recommendations.map((rec) => (
                <div key={rec.eventId} className="recommendation-card">
                  <div className="recommendation-header">
                    <div className="match-score">
                      <div className="score-circle" style={{
                        background: `conic-gradient(#3b82f6 ${rec.score * 3.6}deg, #e5e7eb ${rec.score * 3.6}deg)`
                      }}>
                        <span className="score-value">{Math.round(rec.score)}</span>
                      </div>
                      <span className="score-label">Match Score</span>
                    </div>
                  </div>
                  
                  <div className="recommendation-details">
                    <h3>{rec.event.title}</h3>
                    <p className="event-time">
                      {new Date(rec.event.startTime).toLocaleString()} - {new Date(rec.event.endTime).toLocaleTimeString()}
                    </p>
                    <p className="event-owner">👤 {rec.event.user.name}</p>
                    
                    <div className="match-reasons">
                      {rec.reasons.map((reason: string, idx: number) => (
                        <span key={idx} className="reason-badge">{reason}</span>
                      ))}
                    </div>
                    
                    <div className="score-breakdown">
                      <small>Time: {rec.breakdown.timeCompatibility}%</small>
                      <small>Trust: {rec.breakdown.trustScore}%</small>
                      <small>History: {rec.breakdown.swapHistory}%</small>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => handleRequestSwap(rec.event)}
                    className="btn btn-primary"
                  >
                    Request Swap
                  </button>
                  
                  {rec.forEvent && (
                    <div className="for-event">
                      <small>Best match for: <strong>{rec.forEvent.title}</strong></small>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {swappableSlots.length === 0 ? (
        <div className="empty-state">
          <h2>No swappable slots available</h2>
          <p>Check back later when other users mark their slots as swappable</p>
        </div>
      ) : (
        <div className="slots-grid">
          {swappableSlots.map((slot) => (
            <div key={slot.id} className="slot-card card">
              <div className="slot-header">
                <h3>{slot.title}</h3>
                <span className="badge badge-swappable">AVAILABLE</span>
              </div>
              <div className="slot-info">
                <p>
                  <strong>Owner:</strong> {slot.user?.name}
                </p>
                <p>
                  <strong>Start:</strong> {formatDateTime(slot.startTime)}
                </p>
                <p>
                  <strong>End:</strong> {formatDateTime(slot.endTime)}
                </p>
              </div>
              <button
                onClick={() => handleRequestSwap(slot)}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Request Swap
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && selectedSlot && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Request Swap</h2>
            <div className="swap-details">
              <p>
                <strong>You want:</strong> {selectedSlot.title}
              </p>
              <p className="time-detail">
                {formatDateTime(selectedSlot.startTime)} -{' '}
                {formatDateTime(selectedSlot.endTime)}
              </p>
            </div>
            <div className="divider"></div>
            <h3>Select your slot to offer:</h3>
            {mySwappableSlots.length === 0 ? (
              <p className="error">
                You don't have any swappable slots. Please mark a slot as
                swappable first.
              </p>
            ) : (
              <div className="my-slots-list">
                {mySwappableSlots.map((mySlot) => (
                  <div key={mySlot.id} className="my-slot-option">
                    <div className="my-slot-info">
                      <strong>{mySlot.title}</strong>
                      <p className="time-detail">
                        {formatDateTime(mySlot.startTime)} -{' '}
                        {formatDateTime(mySlot.endTime)}
                      </p>
                    </div>
                    <button
                      onClick={() => handleConfirmSwap(mySlot.id)}
                      className="btn btn-success"
                    >
                      Offer This
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div className="modal-actions">
              <button
                onClick={() => setShowModal(false)}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Marketplace;
