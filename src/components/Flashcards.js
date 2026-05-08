import React, { useState, useEffect, useRef } from 'react';
import { getCurrentDay } from '../data/studyPlan';
import { generateFlashcards } from '../services/anthropicService';
import { getFlashcardsShownToday, incrementFlashcardsShownToday } from '../services/storageService';

const FLASHCARDS_PER_DAY = 30;

const Flashcards = () => {
  const [flashcards, setFlashcards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [cardsShownToday, setCardsShownToday] = useState(0);
  const [dailyLimitReached, setDailyLimitReached] = useState(false);
  const hasLoadedInitial = useRef(false);
  const currentDay = getCurrentDay();

  useEffect(() => {
    if (!hasLoadedInitial.current && currentDay && currentDay.subtopic !== 'Rest') {
      hasLoadedInitial.current = true;
      const shown = getFlashcardsShownToday();
      setCardsShownToday(shown);
      
      if (shown < FLASHCARDS_PER_DAY) {
        const cardsToGenerate = Math.min(10, FLASHCARDS_PER_DAY - shown);
        generateFlashcards(currentDay.topic, currentDay.subtopic, cardsToGenerate).then(cards => {
          setFlashcards(cards);
        });
      } else {
        setDailyLimitReached(true);
      }
    }
  }, []);

  const nextCard = () => {
    if (currentIndex < flashcards.length - 1) {
      setFlipped(false);
      setCurrentIndex(prev => prev + 1);
      incrementFlashcardsShownToday();
      setCardsShownToday(prev => prev + 1);
      
      if (cardsShownToday + 1 >= FLASHCARDS_PER_DAY) {
        setDailyLimitReached(true);
      }
    } else {
      setFlipped(false);
      setCurrentIndex(0);
      incrementFlashcardsShownToday();
      setCardsShownToday(prev => prev + 1);
      
      if (cardsShownToday + 1 >= FLASHCARDS_PER_DAY) {
        setDailyLimitReached(true);
      }
    }
  };

  const flipCard = () => setFlipped(!flipped);

  if (!currentDay) return <div className="container"><p>Study plan completed!</p></div>;

  if (currentDay.subtopic === 'Rest') {
    return (
      <div className="container">
        <h1>Flashcards - Rest Day</h1>
        <div className="card">
          <p>Take it easy today!</p>
        </div>
      </div>
    );
  }

  if (dailyLimitReached) {
    return (
      <div className="container">
        <h1>Flashcards: {currentDay.topic} - {currentDay.subtopic}</h1>
        <div className="card">
          <p><strong>Daily Limit Reached!</strong></p>
          <p>You have reviewed {FLASHCARDS_PER_DAY} flashcards today.</p>
          <p>Come back tomorrow for more flashcards.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Flashcards: {currentDay.topic} - {currentDay.subtopic}</h1>
      <p>Flashcards shown today: {cardsShownToday} / {FLASHCARDS_PER_DAY}</p>
      {flashcards.length > 0 ? (
        <div>
          <div className={`flashcard ${flipped ? 'flipped' : ''}`} onClick={flipCard} style={{ cursor: 'pointer' }}>
            <div className="flashcard-inner">
              <div className="flashcard-front">
                <p>{flashcards[currentIndex].front}</p>
              </div>
              <div className="flashcard-back">
                <p>{flashcards[currentIndex].back}</p>
              </div>
            </div>
          </div>
          <p style={{ marginTop: '20px' }}>Card {currentIndex + 1} of {flashcards.length}</p>
          <button className="button" onClick={nextCard}>Next Card</button>
        </div>
      ) : (
        <p>Loading flashcards...</p>
      )}
    </div>
  );
};

export default Flashcards;