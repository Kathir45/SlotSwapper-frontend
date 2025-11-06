import { useState, useEffect } from 'react';
import { swapAPI } from '../api/client';
import { SwapRequest, SwapRequestStatus } from '../types';
import './SwapHistory.css';

function SwapHistory() {
  const [history, setHistory] = useState<SwapRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | SwapRequestStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const data = await swapAPI.getMySwapRequests();
      // Combine both incoming and outgoing, sort by date
      const allRequests = [...data.incoming, ...data.outgoing].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      setHistory(allRequests);
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to load swap history');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: SwapRequestStatus) => {
    const badges: Record<SwapRequestStatus, string> = {
      PENDING: 'badge-pending',
      ACCEPTED: 'badge-success',
      REJECTED: 'badge-danger',
    };
    return badges[status] || '';
  };

  const filteredHistory = history.filter((request) => {
    const matchesFilter = filter === 'all' || request.status === filter;
    const matchesSearch =
      searchTerm === '' ||
      request.mySlot?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.theirSlot?.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (request.requester?.name.toLowerCase().includes(searchTerm.toLowerCase()) ?? false) ||
      (request.receiver?.name.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);
    return matchesFilter && matchesSearch;
  });

  const getStats = () => {
    const total = history.length;
    const accepted = history.filter((r) => r.status === 'ACCEPTED').length;
    const rejected = history.filter((r) => r.status === 'REJECTED').length;
    const pending = history.filter((r) => r.status === 'PENDING').length;
    const successRate = total > 0 ? ((accepted / total) * 100).toFixed(1) : '0';
    
    return { total, accepted, rejected, pending, successRate };
  };

  const stats = getStats();

  if (loading) {
    return (
      <div className="swap-history-page">
        <div className="loading">Loading swap history...</div>
      </div>
    );
  }

  return (
    <div className="swap-history-page">
      <div className="page-header">
        <h1>📊 Swap History</h1>
        <p>View all your past and current swap requests</p>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Swaps</div>
        </div>
        <div className="stat-card success">
          <div className="stat-value">{stats.accepted}</div>
          <div className="stat-label">Accepted</div>
        </div>
        <div className="stat-card danger">
          <div className="stat-value">{stats.rejected}</div>
          <div className="stat-label">Rejected</div>
        </div>
        <div className="stat-card warning">
          <div className="stat-value">{stats.pending}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card info">
          <div className="stat-value">{stats.successRate}%</div>
          <div className="stat-label">Success Rate</div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label>Filter by Status:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="filter-select"
          >
            <option value="all">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="ACCEPTED">Accepted</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>

        <div className="search-group">
          <input
            type="text"
            placeholder="Search by title or user..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {/* History List */}
      {filteredHistory.length === 0 ? (
        <div className="empty-state">
          <p>📭 {searchTerm || filter !== 'all' ? 'No matching swap requests found' : 'No swap history yet'}</p>
          {!searchTerm && filter === 'all' && (
            <p className="empty-hint">Start swapping slots to build your history!</p>
          )}
        </div>
      ) : (
        <div className="history-list">
          {filteredHistory.map((request) => (
            <div key={request.id} className="history-card">
              <div className="history-card-header">
                <div className="swap-participants">
                  <div className="participant">
                    <span className="participant-label">
                      {request.requester ? 'From:' : 'To:'}
                    </span>
                    <span className="participant-name">
                      {request.requester?.name || request.receiver?.name}
                    </span>
                  </div>
                  <span className="swap-arrow">⇄</span>
                </div>
                <span className={`status-badge ${getStatusBadge(request.status)}`}>
                  {request.status}
                </span>
              </div>

              <div className="swap-details">
                <div className="slot-info">
                  <div className="slot-label">My Slot:</div>
                  <div className="slot-title">{request.mySlot?.title}</div>
                  <div className="slot-time">
                    {request.mySlot && new Date(request.mySlot.startTime).toLocaleString()} →{' '}
                    {request.mySlot && new Date(request.mySlot.endTime).toLocaleString()}
                  </div>
                </div>

                <div className="swap-icon">⇄</div>

                <div className="slot-info">
                  <div className="slot-label">Their Slot:</div>
                  <div className="slot-title">{request.theirSlot?.title}</div>
                  <div className="slot-time">
                    {request.theirSlot && new Date(request.theirSlot.startTime).toLocaleString()} →{' '}
                    {request.theirSlot && new Date(request.theirSlot.endTime).toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="history-card-footer">
                <span className="request-date">
                  📅 {new Date(request.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SwapHistory;
