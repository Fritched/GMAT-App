import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import StudyPlan from './components/StudyPlan';
import DailyStudy from './components/DailyStudy';
import Progress from './components/Progress';
import Flashcards from './components/Flashcards';

function App() {
  const [page, setPage] = useState('dashboard');

  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
        });
    }

    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    // Schedule daily reminder
    const scheduleReminder = () => {
      if (Notification.permission === 'granted') {
        navigator.serviceWorker.ready.then((registration) => {
          registration.active.postMessage({
            type: 'SCHEDULE_NOTIFICATION',
            title: 'GMAT Study Reminder',
            body: 'Time for your daily GMAT study session!',
            delay: 8 * 60 * 60 * 1000 // 8 hours from now, adjust as needed
          });
        });
      }
    };

    scheduleReminder();
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'dashboard':
        return <Dashboard setPage={setPage} />;
      case 'plan':
        return <StudyPlan />;
      case 'daily':
        return <DailyStudy />;
      case 'progress':
        return <Progress />;
      case 'flashcards':
        return <Flashcards />;
      default:
        return <Dashboard setPage={setPage} />;
    }
  };

  return (
    <div className="App">
      <nav className="nav">
        <button onClick={() => setPage('dashboard')}>Dashboard</button>
        <button onClick={() => setPage('plan')}>Study Plan</button>
        <button onClick={() => setPage('daily')}>Daily Study</button>
        <button onClick={() => setPage('progress')}>Progress</button>
        <button onClick={() => setPage('flashcards')}>Flashcards</button>
      </nav>
      {renderPage()}
    </div>
  );
}

export default App;
