/**
 * Ollama API Client for AI Trivia Game
 * Connects to local Ollama instance for question generation
 */

const OLLAMA_BASE_URL = 'http://localhost:11434';
const MODEL = 'llama3.2:latest';
const TIMEOUT_MS = 60000;

// ── Ollama API ──────────────────────────────────────────────

async function ollamaGenerate(prompt, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeout || TIMEOUT_MS);

  try {
    const res = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        model: MODEL,
        prompt,
        stream: false,
        options: {
          temperature: options.temperature ?? 0.7,
          num_predict: options.maxTokens ?? 4096,
        },
      }),
    });

    if (!res.ok) {
      throw new Error(`Ollama returned ${res.status}: ${res.statusText}`);
    }

    const data = await res.json();
    return data.response;
  } finally {
    clearTimeout(timeout);
  }
}

export async function checkOllamaAvailable() {
  try {
    const res = await fetch(`${OLLAMA_BASE_URL}/api/tags`, {
      signal: AbortSignal.timeout(3000),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ── Preset Topics ───────────────────────────────────────────

export const PRESET_TOPICS = [
  { id: '90s-movies',    label: '90s Movies',              emoji: '🎬' },
  { id: 'chemistry',     label: 'Chemistry',               emoji: '🧪' },
  { id: 'memes',         label: 'Memes & Internet Culture', emoji: '🌐' },
  { id: 'geography',     label: 'World Geography',         emoji: '🌍' },
  { id: 'video-games',   label: 'Video Games',             emoji: '🎮' },
  { id: 'sports',        label: 'Sports Trivia',           emoji: '⚽' },
  { id: 'music',         label: 'Music History',           emoji: '🎵' },
  { id: 'science',       label: 'Science & Nature',        emoji: '🔬' },
];

const TOPIC_HINTS = {
  '90s-movies':  'Include films from 1990-1999. Mix blockbusters (Titanic, Jurassic Park) with cult classics. Cover directors, actors, quotes, and box office facts.',
  'chemistry':   'Cover periodic table, chemical reactions, bonding, acids/bases, famous chemists, and everyday chemistry. Keep it accessible for high schoolers.',
  'memes':       'Cover viral memes, internet history, social media moments, famous YouTubers, and online culture from 2005-present. Keep it fun and recognizable.',
  'geography':   'Cover capitals, landmarks, rivers, mountains, country facts, flags, and cultural geography. Mix easy and challenging locations.',
  'video-games': 'Cover classic and modern games, characters, developers, game mechanics, and gaming history. Include Nintendo, PlayStation, PC, and indie games.',
  'sports':      'Cover major sports (football, basketball, soccer, baseball, Olympics). Include records, famous athletes, team history, and rules.',
  'music':       'Cover genres, artists, albums, music history from 1950s-present. Include rock, pop, hip-hop, and classical. Mix eras.',
  'science':     'Cover biology, physics, earth science, space, animals, and nature. Focus on fascinating facts suitable for high schoolers.',
};

// ── Prompt Engineering ──────────────────────────────────────

function buildPrompt(topic, count = 10) {
  const hint = TOPIC_HINTS[topic] || '';
  const topicLabel = PRESET_TOPICS.find(t => t.id === topic)?.label || topic;

  return `You are a trivia question generator for high school students.

Generate exactly ${count} multiple-choice trivia questions about: ${topicLabel}

${hint ? `Topic guidance: ${hint}\n` : ''}
Rules:
- Each question has exactly 4 options
- Exactly one correct answer per question
- "correct" is the 0-based index of the right answer
- Include a brief 1-sentence explanation
- Vary difficulty: 3 easy, 4 medium, 3 hard
- Questions should be fun, educational, and appropriate for high school students
- Do NOT repeat similar questions
- Randomize the position of the correct answer

Respond with ONLY a valid JSON array, no markdown, no commentary:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": 0,
    "explanation": "Brief explanation here."
  }
]

Output ONLY the JSON array:`;
}

// ── Validation ──────────────────────────────────────────────

function validateQuestion(q, index) {
  const errors = [];
  if (!q.question || typeof q.question !== 'string') errors.push(`[${index}] missing question`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`[${index}] needs exactly 4 options`);
  if (typeof q.correct !== 'number' || q.correct < 0 || q.correct > 3) errors.push(`[${index}] correct must be 0-3`);
  if (!q.explanation || typeof q.explanation !== 'string') errors.push(`[${index}] missing explanation`);
  return errors;
}

function validateQuestions(questions) {
  if (!Array.isArray(questions)) return { valid: false, errors: ['Response is not an array'], questions: [] };

  const allErrors = [];
  const valid = [];

  for (let i = 0; i < questions.length; i++) {
    const errors = validateQuestion(questions[i], i);
    if (errors.length === 0) {
      valid.push(questions[i]);
    } else {
      allErrors.push(...errors);
    }
  }

  return {
    valid: valid.length >= 5, // need at least 5 usable questions
    errors: allErrors,
    questions: valid,
  };
}

function extractJSON(text) {
  // Try direct parse first
  try {
    return JSON.parse(text);
  } catch { /* continue */ }

  // Try extracting from markdown code block
  const codeBlock = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlock) {
    try { return JSON.parse(codeBlock[1]); } catch { /* continue */ }
  }

  // Try finding array brackets
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');
  if (start !== -1 && end > start) {
    try { return JSON.parse(text.slice(start, end + 1)); } catch { /* continue */ }
  }

  throw new Error('Could not parse JSON from LLM response');
}

// ── Main Export ─────────────────────────────────────────────

/**
 * Generate trivia questions for a topic
 * @param {string} topic - Topic ID from PRESET_TOPICS or a custom topic string
 * @param {number} count - Number of questions (default 10)
 * @returns {Promise<Array>} Array of validated question objects
 */
export async function generateQuestions(topic, count = 10) {
  const available = await checkOllamaAvailable();
  if (!available) {
    throw new Error('Ollama is not available. Make sure it\'s running on localhost:11434');
  }

  const prompt = buildPrompt(topic, count);
  const raw = await ollamaGenerate(prompt, { temperature: 0.8 });
  const parsed = extractJSON(raw);
  const result = validateQuestions(parsed);

  if (!result.valid) {
    console.warn('Question validation issues:', result.errors);
    if (result.questions.length === 0) {
      throw new Error('Failed to generate valid questions. Try again.');
    }
  }

  return result.questions;
}

export default { generateQuestions, checkOllamaAvailable, PRESET_TOPICS };
