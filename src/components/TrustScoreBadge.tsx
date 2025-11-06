import React from 'react';
import './TrustScoreBadge.css';

interface TrustScoreBadgeProps {
  score: number;
  size?: 'small' | 'medium' | 'large';
  showLabel?: boolean;
}

const getTrustLevel = (score: number): { level: string; color: string; icon: string } => {
  if (score >= 90) return { level: 'Excellent', color: '#22c55e', icon: '⭐' };
  if (score >= 75) return { level: 'Good', color: '#3b82f6', icon: '✓' };
  if (score >= 60) return { level: 'Fair', color: '#eab308', icon: '!' };
  if (score >= 40) return { level: 'Poor', color: '#f97316', icon: '⚠' };
  return { level: 'Very Poor', color: '#ef4444', icon: '✗' };
};

const TrustScoreBadge: React.FC<TrustScoreBadgeProps> = ({ 
  score, 
  size = 'medium',
  showLabel = true 
}) => {
  const { level, color, icon } = getTrustLevel(score);

  return (
    <div className={`trust-score-badge trust-score-badge-${size}`}>
      <div 
        className="trust-score-circle" 
        style={{ 
          borderColor: color,
          background: `conic-gradient(${color} ${score * 3.6}deg, #e5e7eb ${score * 3.6}deg)`
        }}
      >
        <div className="trust-score-inner">
          <span className="trust-score-icon">{icon}</span>
          <span className="trust-score-value">{Math.round(score)}</span>
        </div>
      </div>
      {showLabel && (
        <div className="trust-score-label">
          <span className="trust-score-level" style={{ color }}>
            {level}
          </span>
        </div>
      )}
    </div>
  );
};

export default TrustScoreBadge;
