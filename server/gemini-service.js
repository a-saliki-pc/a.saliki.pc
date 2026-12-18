import { GoogleGenAI } from '@google/genai';
import { buildSystemInstruction } from './system-prompt.js';

let cachedClient = null;

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({ apiKey });
  }
  return cachedClient;
}

function buildInputWithFallbackHistory(message, history, hasPreviousInteractionId) {
  if (hasPreviousInteractionId || !Array.isArray(history) || history.length === 0) {
    return message;
  }
  const transcript = history
    .slice(-8)
    .map((m) => `${m.role === 'user' ? 'Élève' : 'DARRSSY AI'}: ${String(m.text || '').trim()}`)
    .join('\n');

  return `Historique récent de la session :\n${transcript}\n\nNouvelle question de l'élève :\n${message}`;
}

export async function streamDarrssyReply({
  message,
  language = 'fr',
  context = {},
  previousInteractionId = null,
  history = [],
  onDelta,
  onDone
}) {
  const ai = getClient();
  const model = process.env.GEMINI_MODEL || 'gemini-4-hydrogen';
  const systemInstruction = buildSystemInstruction(context, language);
  const input = buildInputWithFallbackHistory(message, history, Boolean(previousInteractionId));

  const requestParams = {
    model,
    input,
    system_instruction: systemInstruction,
    stream: true
  };

  if (previousInteractionId) {
    requestParams.previous_interaction_id = previousInteractionId;
  }

  let interactionId = null;

  const stream = await ai.interactions.create(requestParams);

  for await (const event of stream) {
    if (event.event_type === 'step.delta' && event.delta?.type === 'text') {
      const text = event.delta.text ?? '';
      if (text) {
        onDelta(text);
      }
    } else if (event.event_type === 'interaction.completed') {
      interactionId = event.interaction?.id || null;
    }
  }

  if (onDone) {
    onDone({ interactionId });
  }
}
