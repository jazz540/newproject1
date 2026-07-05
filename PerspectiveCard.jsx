import React from 'react';
import './PerspectiveCard.css';
import { AlertCircle, TrendingDown, TrendingUp } from 'lucide-react';

const PerspectiveCard = ({ data, index }) => {
  const getSentimentIcon = () => {
    switch (data.sentiment) {
      case 'critical': return <TrendingDown size={20} className="sentiment-icon critical" />;
      case 'optimistic': return <TrendingUp size={20} className="sentiment-icon optimistic" />;
      default: return <AlertCircle size={20} className="sentiment-icon skeptical" />;
    }
  };

  const delayClass = `delay-${index + 1 > 3 ? 3 : index + 1}`;

  return (
    <div className={`perspective-card glass animate-fade-in ${delayClass} sentiment-${data.sentiment}`}>
      <div className="card-header">
        <div className="viewpoint-badge">
          {getSentimentIcon()}
          <span>{data.viewpoint}</span>
        </div>
        <div className="confidence-score">
          {data.confidence}% Match
        </div>
      </div>
      
      <p className="summary">{data.summary}</p>
      
      <div className="arguments-list">
        <h4>Key Arguments:</h4>
        <ul>
          {data.arguments.map((arg, i) => (
            <li key={i}>{arg}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PerspectiveCard;
