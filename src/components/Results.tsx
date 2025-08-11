import React from 'react';
import { QuizResult } from '../types';

interface ResultsProps {
  result: QuizResult;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ result, onRestart }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreMessage = () => {
    if (result.score >= 90) return "🎉 Excellent! You're a quiz master!";
    if (result.score >= 70) return "👍 Great job! You know your stuff!";
    if (result.score >= 50) return "😊 Good effort! Keep learning!";
    return "📚 Keep studying! You'll get better!";
  };

  const getScoreColor = () => {
    if (result.score >= 90) return "#28a745";
    if (result.score >= 70) return "#17a2b8";
    if (result.score >= 50) return "#ffc107";
    return "#dc3545";
  };

  return (
    <div className="container">
      <div className="card">
        <div className="results">
          <h2>🎯 Quiz Results</h2>
          
          <div style={{ 
            fontSize: '48px', 
            color: getScoreColor(), 
            margin: '20px 0',
            fontWeight: 'bold'
          }}>
            {result.score}%
          </div>
          
          <p style={{ fontSize: '18px', marginBottom: '30px', color: '#666' }}>
            {getScoreMessage()}
          </p>

          <div className="results-grid">
            <div className="result-item">
              <h4>Correct Answers</h4>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>
                {result.correctAnswers} / {result.totalQuestions}
              </div>
            </div>
            
            <div className="result-item">
              <h4>Time Taken</h4>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>
                {formatTime(result.timeTaken)}
              </div>
            </div>
            
            <div className="result-item">
              <h4>Category</h4>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#667eea', textTransform: 'capitalize' }}>
                {result.category}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '40px' }}>
            <button className="btn" onClick={onRestart}>
              🎯 Take Another Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results; 