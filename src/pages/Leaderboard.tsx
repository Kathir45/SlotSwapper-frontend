import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TrustScoreBadge from '../components/TrustScoreBadge';
import './Leaderboard.css';

interface LeaderboardUser {
  id: string;
  name: string;
  email: string;
  trustScore: number;
  totalSwaps: number;
  completedSwaps: number;
}

const Leaderboard: React.FC = () => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    fetchLeaderboard();
  }, [limit]);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:5000/api/leaderboard?limit=${limit}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLeaderboard(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load leaderboard');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const calculateCompletionRate = (user: LeaderboardUser) => {
    if (user.totalSwaps === 0) return 0;
    return Math.round((user.completedSwaps / user.totalSwaps) * 100);
  };

  if (loading) {
    return (
      <div className="leaderboard-container">
        <div className="loading">Loading leaderboard...</div>
      </div>
    );
  }

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h1>🏆 Trust Score Leaderboard</h1>
        <p>Top users ranked by reliability and swap completion rate</p>
        
        <div className="leaderboard-controls">
          <label>
            Show top:
            <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </label>
        </div>
      </div>

      {error && (
        <div className="error-message">{error}</div>
      )}

      {leaderboard.length === 0 ? (
        <div className="no-data">
          <p>No users to display yet. Complete swaps to appear on the leaderboard!</p>
        </div>
      ) : (
        <div className="leaderboard-list">
          {leaderboard.map((user, index) => (
            <div 
              key={user.id} 
              className={`leaderboard-item ${index < 3 ? `rank-${index + 1}` : ''}`}
            >
              <div className="leaderboard-rank">
                {index === 0 && '🥇'}
                {index === 1 && '🥈'}
                {index === 2 && '🥉'}
                {index >= 3 && `#${index + 1}`}
              </div>

              <div className="leaderboard-user">
                <div className="user-info">
                  <h3>{user.name}</h3>
                  <p className="user-email">{user.email}</p>
                </div>
              </div>

              <div className="leaderboard-stats">
                <div className="stat">
                  <span className="stat-label">Total Swaps</span>
                  <span className="stat-value">{user.totalSwaps}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Completed</span>
                  <span className="stat-value">{user.completedSwaps}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Success Rate</span>
                  <span className="stat-value">{calculateCompletionRate(user)}%</span>
                </div>
              </div>

              <div className="leaderboard-score">
                <TrustScoreBadge score={user.trustScore} size="medium" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
