import React, { useState, useEffect } from 'react';
import { googleCalendarAPI } from '../api/client';
import { useConfirm } from './ConfirmProvider';
import { useToast } from './ToastProvider';
import './GoogleCalendarSettings.css';

const GoogleCalendarSettings: React.FC = () => {
  const [connected, setConnected] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [importing, setImporting] = useState(false);
  const confirm = useConfirm();
  const toast = useToast();

  useEffect(() => {
    checkStatus();
    
    // Listen for OAuth callback
    window.addEventListener('message', handleOAuthMessage);
    return () => window.removeEventListener('message', handleOAuthMessage);
  }, []);

  const checkStatus = async () => {
    try {
      const status = await googleCalendarAPI.getStatus();
      setConnected(status.connected);
    } catch (err) {
      console.error('Failed to check status:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthMessage = async (event: MessageEvent) => {
    if (event.data.type === 'GOOGLE_AUTH_SUCCESS') {
      const { tokens } = event.data;
      
      try {
        await googleCalendarAPI.connect(
          tokens.access_token,
          tokens.refresh_token,
          tokens.expiry_date
        );
        
        toast.success('Google Calendar connected successfully!');
        setConnected(true);
        setError('');
      } catch (err: any) {
        toast.error(err.response?.data?.error || 'Failed to connect Google Calendar');
      }
    }
  };

  const handleConnect = async () => {
    try {
      setError('');
      const { authUrl } = await googleCalendarAPI.getAuthUrl();
      
      // Open OAuth popup
      const width = 600;
      const height = 700;
      const left = window.screenX + (window.outerWidth - width) / 2;
      const top = window.screenY + (window.outerHeight - height) / 2;
      
      window.open(
        authUrl,
        'Google Calendar Authorization',
        `width=${width},height=${height},left=${left},top=${top}`
      );
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to initiate connection');
    }
  };

  const handleDisconnect = async () => {
    const confirmed = await confirm.confirm({
      variant: 'danger',
      title: 'Disconnect Google Calendar?',
      message: 'Are you sure you want to disconnect Google Calendar?',
      confirmText: 'Disconnect',
      cancelText: 'Cancel',
    });

    if (!confirmed) return;

    try {
      setError('');
      setSuccess('');
      await googleCalendarAPI.disconnect();
      setConnected(false);
      toast.success('Google Calendar disconnected successfully');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to disconnect');
    }
  };

  const handleImport = async () => {
    try {
      setError('');
      setSuccess('');
      setImporting(true);
      
      const result = await googleCalendarAPI.importEvents();
      
      toast.success(`Successfully imported ${result.imported} events!`);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to import events');
    } finally {
      setImporting(false);
    }
  };

  if (loading) {
    return (
      <div className="google-calendar-settings">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="google-calendar-settings">
      <div className="settings-header">
        <h3>📅 Google Calendar Integration</h3>
        <div className={`status-badge ${connected ? 'connected' : 'disconnected'}`}>
          {connected ? '● Connected' : '○ Not Connected'}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {!connected ? (
        <div className="connect-section">
          <p className="description">
            Connect your Google Calendar to automatically import events and keep them in sync.
          </p>
          
          <div className="features-list">
            <div className="feature-item">
              <span className="icon">📥</span>
              <span>Import events from Google Calendar</span>
            </div>
            <div className="feature-item">
              <span className="icon">📤</span>
              <span>Export SlotSwapper events to Google Calendar</span>
            </div>
            <div className="feature-item">
              <span className="icon">🔄</span>
              <span>Keep events synchronized</span>
            </div>
          </div>

          <button onClick={handleConnect} className="btn btn-primary">
            <span className="google-icon">G</span>
            Connect Google Calendar
          </button>

          <p className="privacy-note">
            <small>
              We only access your calendar events. We never store your Google password.
              You can disconnect at any time.
            </small>
          </p>
        </div>
      ) : (
        <div className="connected-section">
          <p className="description">
            Your Google Calendar is connected. You can now import and sync events.
          </p>

          <div className="actions">
            <button 
              onClick={handleImport} 
              className="btn btn-primary"
              disabled={importing}
            >
              {importing ? 'Importing...' : '📥 Import Events from Google Calendar'}
            </button>

            <button 
              onClick={handleDisconnect} 
              className="btn btn-secondary"
            >
              Disconnect Google Calendar
            </button>
          </div>

          <div className="info-box">
            <h4>How it works:</h4>
            <ul>
              <li>Click "Import Events" to bring in your Google Calendar events</li>
              <li>Events will be marked as "BUSY" by default</li>
              <li>You can later mark them as "SWAPPABLE" if needed</li>
              <li>When you create or update events in SlotSwapper, they'll sync to Google Calendar</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleCalendarSettings;
