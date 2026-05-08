import React from 'react';
import { loadProgress, getTodayProgress } from '../services/storageService';

const ProgressBar = ({ percentage, label }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <p style={{ marginBottom: '8px' }}><strong>{label}</strong></p>
      <div style={{
        width: '100%',
        height: '30px',
        backgroundColor: '#e0e0e0',
        borderRadius: '5px',
        overflow: 'hidden',
        border: '1px solid #999'
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          backgroundColor: '#4CAF50',
          transition: 'width 0.3s ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '12px'
        }}>
          {percentage > 0 && `${Math.round(percentage)}%`}
        </div>
      </div>
    </div>
  );
};

const Progress = () => {
  const progress = loadProgress();
  const todayProgress = getTodayProgress();

  return (
    <div className="container">
      <h1>Progress Tracker</h1>
      <div className="card">
        <h2>Today's Progress</h2>
        <ProgressBar percentage={todayProgress} label="Daily Completion" />
      </div>
      <div className="card">
        <h2>Weekly Progress</h2>
        {progress.weeklyProgress.map((prog, i) => (
          <ProgressBar key={i} percentage={Math.round(prog)} label={`Week ${i+1}`} />
        ))}
      </div>
      <div className="card">
        <h2>Streak</h2>
        <p>{progress.streak} consecutive days</p>
      </div>
      <div className="card">
        <h2>Accuracy per Topic</h2>
        <ul>
          {Object.entries(progress.topicAccuracy).map(([topic, acc]) => (
            <li key={topic}>{topic}: {Math.round(acc * 100)}%</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Progress;