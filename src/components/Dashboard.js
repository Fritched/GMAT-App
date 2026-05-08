import React from 'react';
import { getCurrentDay } from '../data/studyPlan';
import { loadProgress } from '../services/storageService';

const Dashboard = ({ setPage }) => {
  const currentDay = getCurrentDay();
  const progress = loadProgress();

  return (
    <div className="container">
      <h1>GMAT Study Coach</h1>
      <div className="card">
        <h2>Today's Study</h2>
        {currentDay ? (
          <div>
            <p>Week {currentDay.week}, Day {currentDay.day}: {currentDay.topic} - {currentDay.subtopic}</p>
            <ul>
              {currentDay.schedule.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <button className="button" onClick={() => setPage('daily')}>Start Studying</button>
          </div>
        ) : (
          <p>Study plan completed!</p>
        )}
      </div>
      <div className="card">
        <h2>Progress</h2>
        <p>Streak: {progress.streak} days</p>
        <p>Completed Days: {progress.completedDays.length}</p>
        <button className="button" onClick={() => setPage('progress')}>View Details</button>
      </div>
      <div className="card">
        <h2>Flashcards</h2>
        <button className="button" onClick={() => setPage('flashcards')}>Practice Flashcards</button>
      </div>
    </div>
  );
};

export default Dashboard;