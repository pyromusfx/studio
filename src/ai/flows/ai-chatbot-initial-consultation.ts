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
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional().describe('The chat history between the user and the chatbot.'),
});
export type AIChatbotInitialConsultationInput = z.infer<typeof AIChatbotInitialConsultationInputSchema>;

const AIChatbotInitialConsultationOutputSchema = z.object({
  chatbotResponse: z.string().describe('The chatbot response to the user message.'),
  offerAttorneyContact: z.boolean().describe('Whether to offer the user to contact an attorney.'),
});
export type AIChatbotInitialConsultationOutput = z.infer<typeof AIChatbotInitialConsultationOutputSchema>;

export async function aiChatbotInitialConsultation(input: AIChatbotInitialConsultationInput): Promise<AIChatbotInitialConsultationOutput> {
  return aiChatbotInitialConsultationFlow(input);
}

const offerAttorneyContactTool = ai.defineTool({
  name: 'offerAttorneyContact',
  description: 'Determines whether the chatbot should offer the user to contact an attorney based on the conversation history and user message.',
  inputSchema: z.object({
    userMessage: z.string().describe('The user message to the chatbot.'),
    chatHistory: z.array(z.object({
      role: z.enum(['user', 'assistant']),
      content: z.string(),
    })).optional().describe('The chat history between the user and the chatbot.'),
  }),
  outputSchema: z.boolean(),
}, async (input) => {
  // Implement logic to determine whether to offer attorney contact.
  // This could be based on keywords, conversation length, or other factors.
  // For simplicity, let's offer attorney contact after 3 turns of conversation.
  const historyLength = input.chatHistory?.length || 0;
  return historyLength >= 3;
});

const aiChatbotInitialConsultationPrompt = ai.definePrompt({
  name: 'aiChatbotInitialConsultationPrompt',
  input: {schema: AIChatbotInitialConsultationInputSchema},
  output: {schema: AIChatbotInitialConsultationOutputSchema},
  tools: [offerAttorneyContactTool],
  system: `You are an AI chatbot that offers initial legal consultations on law, justice, and court-related topics. You will provide helpful and informative responses to user inquiries.  After a few turns, use the offerAttorneyContact tool to determine if the user should be offered a directory of lawyers.  Do not mention the tool directly.`,
  prompt: `{{#if chatHistory}}
  Here is the chat history:
  {{#each chatHistory}}
  {{this.role}}: {{this.content}}
  {{/each}}
  {{/if}}
  user: {{{userMessage}}}
`,
  config: {
    model: 'googleai/gemini-2.5-flash',
    // Add safety settings if needed
  }
});

const aiChatbotInitialConsultationFlow = ai.defineFlow(
  {
    name: 'aiChatbotInitialConsultationFlow',
    inputSchema: AIChatbotInitialConsultationInputSchema,
    outputSchema: AIChatbotInitialConsultationOutputSchema,
  },
  async input => {
    const {output} = await aiChatbotInitialConsultationPrompt(input);
    return output!;
  }
);
