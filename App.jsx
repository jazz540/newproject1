import React, { useState } from 'react';
import { Search, Loader2, Zap } from 'lucide-react';
import PerspectiveCard from './components/PerspectiveCard';
import './index.css';

function App() {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });

      if (!response.ok) {
        throw new Error('Failed to analyze topic');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred while connecting to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="hero animate-fade-in">
        <div className="logo-container">
          <Zap className="logo-icon" size={32} />
          <h1 className="glow-text">EchoBreaker</h1>
        </div>
        <p className="subtitle">Shatter your echo chamber. Discover contrasting perspectives instantly.</p>
        
        <form onSubmit={handleAnalyze} className="search-form glass">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Enter a trending topic, opinion, or article URL..." 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            disabled={loading}
          />
          <button type="submit" disabled={loading || !topic.trim()}>
            {loading ? <Loader2 className="spinner" size={20} /> : 'Analyze'}
          </button>
        </form>
      </header>

      {error && <div className="error-message animate-fade-in glass">{error}</div>}

      {result && (
        <main className="results-container animate-fade-in delay-1">
          <div className="results-header glass">
            <h2>Analysis for: <span>"{result.topic}"</span></h2>
            <p>{result.aiConclusion}</p>
          </div>

          <div className="perspectives-grid">
            {result.perspectives.map((persp, index) => (
              <PerspectiveCard key={persp.id} data={persp} index={index} />
            ))}
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
