'use server';

/**
 * @fileOverview AI chatbot that offers initial legal consultations.
 *
 * - aiChatbotInitialConsultation - A function that handles the initial legal consultation process.
 * - AIChatbotInitialConsultationInput - The input type for the aiChatbotInitialConsultation function.
 * - AIChatbotInitialConsultationOutput - The return type for the aiChatbotInitialConsultation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatbotInitialConsultationInputSchema = z.object({
  userMessage: z.string().describe('The user message to the chatbot.'),
  chatHistory: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
      })
    )
    .optional()
    .describe('The chat history between the user and the chatbot.'),
});
export type AIChatbotInitialConsultationInput = z.infer<
  typeof AIChatbotInitialConsultationInputSchema
>;

const AIChatbotInitialConsultationOutputSchema = z.object({
  chatbotResponse: z
    .string()
    .describe('The chatbot response to the user message.'),
  offerAttorneyContact: z
    .boolean()
    .describe('Whether to offer the user to contact an attorney.'),
});
export type AIChatbotInitialConsultationOutput = z.infer<
  typeof AIChatbotInitialConsultationOutputSchema
>;

export async function aiChatbotInitialConsultation(
  input: AIChatbotInitialConsultationInput
): Promise<AIChatbotInitialConsultationOutput> {
  return aiChatbotInitialConsultationFlow(input);
}

const aiChatbotInitialConsultationFlow = ai.defineFlow(
  {
    name: 'aiChatbotInitialConsultationFlow',
    inputSchema: AIChatbotInitialConsultationInputSchema,
    outputSchema: AIChatbotInitialConsultationOutputSchema,
  },
  async input => {
    const chatHistory =
      input.chatHistory?.map(message => {
        return {
          role: message.role === 'assistant' ? ('model' as const) : message.role,
          content: message.content,
        };
      }) || [];

    const llmResponse = await ai.generate({
      model: 'google/gemini-pro',
      prompt: input.userMessage,
      history: chatHistory,
    });

    const shouldOffer = chatHistory.length >= 5; // Offer after 3 user messages and 2 assistant responses

    return {
      chatbotResponse: llmResponse.text,
      offerAttorneyContact: shouldOffer,
    };
  }
);
