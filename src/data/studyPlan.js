// Study plan data - GMAT Focus Edition Structure
export const studyPlan = [
  {
    week: 1,
    topic: 'Quantitative',
    days: [
      { day: 1, subtopic: 'Arithmetic', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 2, subtopic: 'Algebra', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 3, subtopic: 'Geometry', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 4, subtopic: 'Word Problems', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 5, subtopic: 'Mixed Quantitative', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 6, subtopic: 'Quantitative Review', schedule: ['1 hour review', '1 hour practice'] },
      { day: 7, subtopic: 'Rest', schedule: ['Light review'] },
    ]
  },
  {
    week: 2,
    topic: 'Verbal',
    days: [
      { day: 1, subtopic: 'Reading Comprehension', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 2, subtopic: 'Critical Reasoning', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 3, subtopic: 'Sentence Correction', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 4, subtopic: 'Mixed Verbal', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 5, subtopic: 'Advanced Verbal', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 6, subtopic: 'Verbal Review', schedule: ['1 hour review', '1 hour practice'] },
      { day: 7, subtopic: 'Rest', schedule: ['Light review'] },
    ]
  },
  {
    week: 3,
    topic: 'Data Insights',
    days: [
      { day: 1, subtopic: 'Data Interpretation', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 2, subtopic: 'Graphics Interpretation', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 3, subtopic: 'Two-Part Analysis', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 4, subtopic: 'Table Analysis', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 5, subtopic: 'Mixed Data Insights', schedule: ['30 min review', '1 hour practice', '30 min flashcards'] },
      { day: 6, subtopic: 'Data Insights Review', schedule: ['1 hour review', '1 hour practice'] },
      { day: 7, subtopic: 'Rest', schedule: ['Light review'] },
    ]
  },
  {
    week: 4,
    topic: 'Mixed Practice',
    days: [
      { day: 1, subtopic: 'Quantitative & Verbal Mix', schedule: ['45 min quant', '45 min verbal', '30 min flashcards'] },
      { day: 2, subtopic: 'Data Insights & Critical Reasoning', schedule: ['45 min data insights', '45 min CR', '30 min flashcards'] },
      { day: 3, subtopic: 'Full Practice Test Section', schedule: ['1 hour mixed practice', '30 min review'] },
      { day: 4, subtopic: 'Weak Areas Focus', schedule: ['1 hour targeted practice', '30 min flashcards'] },
      { day: 5, subtopic: 'Mixed Review', schedule: ['45 min each section', '30 min flashcards'] },
      { day: 6, subtopic: 'Final Review', schedule: ['1 hour comprehensive review', '1 hour practice'] },
      { day: 7, subtopic: 'Rest', schedule: ['Light review'] },
    ]
  }
];

export const getCurrentDay = () => {
  const startDate = new Date('2026-05-02'); // Assume start date, can be configurable
  const today = new Date();
  const diffTime = Math.abs(today - startDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  const weekIndex = Math.floor((diffDays - 1) / 7);
  const dayIndex = (diffDays - 1) % 7;
  if (weekIndex >= 4) return null; // Plan over
  return { week: weekIndex + 1, day: dayIndex + 1, ...studyPlan[weekIndex].days[dayIndex] };
};