// Local storage utilities
export const saveProgress = (progress) => {
  localStorage.setItem('gmatProgress', JSON.stringify(progress));
};

export const loadProgress = () => {
  const data = localStorage.getItem('gmatProgress');
  return data ? JSON.parse(data) : {
    streak: 0,
    lastStudyDate: null,
    completedDays: [],
    topicAccuracy: { Quantitative: 0, Verbal: 0, 'Data Insights': 0, 'Mixed Practice': 0 },
    weeklyProgress: [0, 0, 0, 0]
  };
};

export const getTodayProgress = () => {
  const progress = loadProgress();
  const today = new Date().toDateString();
  const todayCompleted = progress.completedDays.filter(day => day.date === today).length;
  // 7 days in a week, so max 7 days per week * 14 questions per day / 98 total possible = simplified to days completed / 7 * 100
  return Math.min((todayCompleted / 7) * 100, 100);
};

export const getFlashcardsShownToday = () => {
  const data = localStorage.getItem('flashcardsToday');
  const stored = data ? JSON.parse(data) : { date: null, count: 0 };
  const today = new Date().toDateString();
  
  // Reset if it's a new day
  if (stored.date !== today) {
    return 0;
  }
  return stored.count;
};

export const incrementFlashcardsShownToday = () => {
  const today = new Date().toDateString();
  const current = getFlashcardsShownToday();
  localStorage.setItem('flashcardsToday', JSON.stringify({ date: today, count: current + 1 }));
  return current + 1;
};

export const resetFlashcardsDaily = () => {
  const today = new Date().toDateString();
  localStorage.setItem('flashcardsToday', JSON.stringify({ date: today, count: 0 }));
};

export const updateProgress = (day, topic, accuracy) => {
  const progress = loadProgress();
  const today = new Date().toDateString();
  if (progress.lastStudyDate !== today) {
    progress.streak += 1;
    progress.lastStudyDate = today;
  }
  progress.completedDays.push({ day, topic, accuracy, date: today });
  progress.topicAccuracy[topic] = (progress.topicAccuracy[topic] + accuracy) / 2; // Simple average
  const week = Math.floor((new Date() - new Date('2024-01-01')) / (7 * 24 * 60 * 60 * 1000)) + 1;
  progress.weeklyProgress[week - 1] = (progress.weeklyProgress[week - 1] + 1) / 7 * 100; // Percentage
  saveProgress(progress);
};