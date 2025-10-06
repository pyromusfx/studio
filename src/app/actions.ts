'use server';

import {
  aiChatbotInitialConsultation,
  AIChatbotInitialConsultationInput,
} from '@/ai/flows/ai-chatbot-initial-consultation';

export async function getChatbotResponse(input: AIChatbotInitialConsultationInput) {
  // In a real application, you would add validation, error handling, and rate-limiting here.
  return await aiChatbotInitialConsultation(input);
}
