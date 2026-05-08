import React from 'react';
import { studyPlan } from '../data/studyPlan';

const StudyPlan = () => {
  return (
    <div className="container">
      <h1>4-Week GMAT Study Plan</h1>
      {studyPlan.map(week => (
        <div key={week.week} className="card">
          <h2>Week {week.week}: {week.topic}</h2>
          <ul>
            {week.days.map(day => (
              <li key={day.day}>
                Day {day.day}: {day.subtopic} - {day.schedule.join(', ')}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default StudyPlan;