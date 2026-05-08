import React, { useState, useEffect, useRef } from 'react';
import { getCurrentDay } from '../data/studyPlan';
import { generateQuestion } from '../services/anthropicService';
import { updateProgress } from '../services/storageService';

const DailyStudy = () => {
  const [question, setQuestion] = useState(null);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [questionCount, setQuestionCount] = useState(0);
  const hasLoadedInitial = useRef(false);
  const currentDay = getCurrentDay();

  const generateNewQuestion = async () => {
    if (currentDay && currentDay.subtopic !== 'Rest') {
      const newQuestion = await generateQuestion(currentDay.topic, currentDay.subtopic);
      setQuestion(newQuestion);
      setSelectedAnswer('');
      setShowResult(false);
    }
  };

  // Only load the initial question once when component mounts
  useEffect(() => {
    if (!hasLoadedInitial.current && currentDay && currentDay.subtopic !== 'Rest') {
      hasLoadedInitial.current = true;
      generateNewQuestion();
    }
  }, []);

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setShowResult(true);
    const accuracy = selectedAnswer === question.correct ? 1 : 0;
    updateProgress(currentDay.day, currentDay.topic, accuracy);
  };

  const handleNextQuestion = () => {
    setQuestionCount(prev => prev + 1);
    generateNewQuestion();
  };

  if (!currentDay) return <div className="container"><p>Study plan completed!</p></div>;

  if (currentDay.subtopic === 'Rest') {
    return (
      <div className="container">
        <h1>Daily Study - Day {currentDay.day} of Week {currentDay.week}</h1>
        <div className="card">
          <h2>Rest Day</h2>
          <p>Take it easy today! Focus on light review and mental preparation.</p>
          <h3>Today's Schedule:</h3>
          <ul>
            {currentDay.schedule.map((item, i) => <li key={i}>{item}</li>)}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Daily Study - Day {currentDay.day} of Week {currentDay.week}</h1>
      <div className="card">
        <h2>Today's Focus: {currentDay.topic} - {currentDay.subtopic}</h2>
        <p>Question {questionCount + 1}</p>
        <h3>Today's Schedule:</h3>
        <ul>
          {currentDay.schedule.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      </div>
      <div className="card">
        <h2>Practice Question</h2>
        {question ? (
          <div>
            <p><strong>{question.question}</strong></p>
            {question.choices.map(choice => (
              <div key={choice[0]} style={{ margin: '10px 0' }}>
                <label>
                  <input
                    type="radio"
                    name="answer"
                    value={choice[0]}
                    onChange={(e) => setSelectedAnswer(e.target.value)}
                    disabled={showResult}
                    style={{ marginRight: '10px' }}
                  />
                  {choice}
                </label>
              </div>
            ))}
            {!showResult && (
              <button
                className="button"
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                style={{ marginTop: '20px' }}
              >
                Submit Answer
              </button>
            )}
            {showResult && (
              <div style={{ marginTop: '20px', padding: '15px', backgroundColor: selectedAnswer === question.correct ? '#d4edda' : '#f8d7da', borderRadius: '5px' }}>
                <p><strong>Your Answer: {selectedAnswer}</strong></p>
                <p><strong>Correct Answer: {question.correct}</strong></p>
                <p><strong>Explanation:</strong> {question.explanation}</p>
                <button
                  className="button"
                  onClick={handleNextQuestion}
                  style={{ marginTop: '15px' }}
                >
                  Next Question
                </button>
              </div>
            )}
          </div>
        ) : (
          <p>Loading question...</p>
        )}
      </div>
    </div>
  );
};

export default DailyStudy;