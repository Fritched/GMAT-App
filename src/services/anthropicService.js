import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.REACT_APP_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true // Note: In production, use a backend proxy
});

const getQuestionTypeForTopic = (topic, subtopic) => {
  // Add null checks and default fallbacks
  const safeTopic = topic || 'Quantitative';
  const safeSubtopic = subtopic || 'General';

  const topicLower = safeTopic.toLowerCase();
  const subtopicLower = safeSubtopic.toLowerCase();

  // Define varied question types for each category
  const questionTypes = {
    'quantitative': [
      'problem solving',
      'data sufficiency'
    ],
    'verbal': [
      'sentence correction',
      'reading comprehension',
      'critical reasoning'
    ],
    'data insights': [
      'table analysis',
      'graphic interpretation',
      'two-part analysis'
    ],
    'mixed practice': [
      'strengthen the argument',
      'weaken the argument',
      'assumption',
      'inference'
    ]
  };

  // Find matching category
  let qTypes = [];
  if (topicLower.includes('quant')) qTypes = questionTypes['quantitative'];
  else if (topicLower.includes('verbal')) qTypes = questionTypes['verbal'];
  else if (topicLower.includes('data')) qTypes = questionTypes['data insights'];
  else if (topicLower.includes('mixed') || topicLower.includes('critical')) qTypes = questionTypes['mixed practice'];

  // Select a random question type from the list
  if (qTypes.length > 0) {
    return qTypes[Math.floor(Math.random() * qTypes.length)];
  }
  return '';
};

export const generateQuestion = async (topic, subtopic) => {
  // Add null checks for topic and subtopic
  const safeTopic = topic || 'Quantitative';
  const safeSubtopic = subtopic || 'General';

  const questionType = getQuestionTypeForTopic(safeTopic, safeSubtopic);
  const typeSpec = questionType ? ` specifically a ${questionType} question` : '';
  const prompt = `Generate a GMAT-style practice question for ${safeTopic} - ${safeSubtopic}${typeSpec}. Include the question, 5 answer choices (A-E), and the correct answer with explanation. Format as JSON: { question: "", choices: ["A. ", "B. ", ...], correct: "A", explanation: "" }`;

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }]
    });

    const content = response.content[0].text;
    // Strip markdown code blocks if present
    const cleanedContent = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    return JSON.parse(cleanedContent);
  } catch (error) {
    console.error('Error generating question:', error);
    return null;
  }
};

export const generateFlashcards = async (topic, subtopic, count = 10) => {
  const prompt = `Generate ${count} flashcards for GMAT ${topic} - ${subtopic}. Each flashcard should have a front (question/concept) and back (answer/explanation). Format as JSON array: [{ front: "", back: "" }, ...]`;

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }]
    });

    const content = response.content[0].text;
    // Strip markdown code blocks if present
    const cleanedContent = content.replace(/^```json\s*/, '').replace(/\s*```$/, '');
    return JSON.parse(cleanedContent);
  } catch (error) {
    console.error('Error generating flashcards:', error);
    return [];
  }
};