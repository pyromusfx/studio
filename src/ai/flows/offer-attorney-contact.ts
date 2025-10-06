'use server';

/**
 * @fileOverview Determines when to offer the user a contact with a human lawyer.
 *
 * - shouldOfferAttorneyContact - A function that determines if the user should be offered attorney contact.
 * - ShouldOfferAttorneyContactInput - The input type for the shouldOfferAttorneyContact function.
 * - ShouldOfferAttorneyContactOutput - The return type for the shouldOfferAttorneyContact function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ShouldOfferAttorneyContactInputSchema = z.object({
  chatHistory: z
    .string()
    .describe('The complete chat history between the user and the AI chatbot.'),
});
export type ShouldOfferAttorneyContactInput = z.infer<
  typeof ShouldOfferAttorneyContactInputSchema
>;

const ShouldOfferAttorneyContactOutputSchema = z.object({
  shouldOffer: z
    .boolean()
    .describe(
      'Whether the user should be offered the option to contact a human lawyer.'
    ),
  reason: z
    .string()
    .describe(
      'The reason why the user should or should not be offered the option to contact a human lawyer.'
    ),
});
export type ShouldOfferAttorneyContactOutput = z.infer<
  typeof ShouldOfferAttorneyContactOutputSchema
>;

export async function shouldOfferAttorneyContact(
  input: ShouldOfferAttorneyContactInput
): Promise<ShouldOfferAttorneyContactOutput> {
  return shouldOfferAttorneyContactFlow(input);
}

const prompt = ai.definePrompt({
  name: 'shouldOfferAttorneyContactPrompt',
  input: {schema: ShouldOfferAttorneyContactInputSchema},
  output: {schema: ShouldOfferAttorneyContactOutputSchema},
  prompt: `You are an AI assistant that analyzes chat history between a user and an AI legal chatbot to determine if the user should be offered the option to contact a human lawyer.

  Consider the following factors:
  - Has the user clearly articulated their legal issue or problem?
  - Has the user received sufficient initial guidance from the AI chatbot?
  - Does the user seem to require more in-depth or personalized assistance that a human lawyer could provide?
  - Would contacting a lawyer be beneficial to the user?

  Based on these factors and the chat history provided below, determine whether the user should be offered the option to contact a human lawyer.

  Chat History:
  {{chatHistory}}
  \n
  Return a JSON object with the following properties:
  - \"shouldOffer\": true if the user should be offered the option to contact a human lawyer, false otherwise.
  - \"reason\": A brief explanation of why the user should or should not be offered the option to contact a human lawyer.
  \n  Make sure the output is valid JSON.
  `,
});

const shouldOfferAttorneyContactFlow = ai.defineFlow(
  {
    name: 'shouldOfferAttorneyContactFlow',
    inputSchema: ShouldOfferAttorneyContactInputSchema,
    outputSchema: ShouldOfferAttorneyContactOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
