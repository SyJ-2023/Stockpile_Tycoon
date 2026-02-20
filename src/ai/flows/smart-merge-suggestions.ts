'use server';

/**
 * @fileOverview A Genkit flow that provides smart merge suggestions for the Stockpile Tycoon game.
 *
 * - smartMergeSuggestions - A function that takes the player's current assets and suggests optimal merge combinations.
 * - SmartMergeSuggestionsInput - The input type for the smartMergeSuggestions function.
 * - SmartMergeSuggestionsOutput - The return type for the smartMergeSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartMergeSuggestionsInputSchema = z.object({
  assets: z
    .string()
    .describe("A string representation of the player's current assets in the game."),
  gameState: z.string().describe('A summary of the current game state.'),
  language: z.string().describe('The language for the response (e.g., "es", "en").'),
});
export type SmartMergeSuggestionsInput = z.infer<typeof SmartMergeSuggestionsInputSchema>;

const SmartMergeSuggestionsOutputSchema = z.object({
  suggestions: z
    .string()
    .describe("A list of suggested merge combinations based on the player's current assets and game state."),
});
export type SmartMergeSuggestionsOutput = z.infer<typeof SmartMergeSuggestionsOutputSchema>;

export async function smartMergeSuggestions(
  input: SmartMergeSuggestionsInput
): Promise<SmartMergeSuggestionsOutput> {
  return smartMergeSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartMergeSuggestionsPrompt',
  input: {schema: SmartMergeSuggestionsInputSchema},
  output: {schema: SmartMergeSuggestionsOutputSchema},
  prompt: `You are an expert in Stockpile Tycoon, an idle clicker merge game. You are helping the player by suggesting optimal merge combinations to maximize their profits. Your response MUST be in the following language: {{{language}}}.

  Analyze the player's current assets and the current game state to provide strategic merge suggestions. Consider factors like asset levels, merge costs, and potential profit gains.

  Current Assets: {{{assets}}}
  Game State: {{{gameState}}}

  Provide a clear and concise list of merge suggestions. Focus on merges that will significantly increase the player's income or unlock new assets. Explain why you suggested those merges.
  If the language is 'es', format your response as a list of strings where each string has the format \"Activo1 + Activo2 => Activo3 porque Razón\".
  If the language is 'en', format your response as a list of strings where each string has the format \"Asset1 + Asset2 => Asset3 because Reason\".
  If there are no good merge suggestions, respond with \"There are no good merge suggestions right now\" (or the Spanish equivalent if language is 'es').
  `,
});

const smartMergeSuggestionsFlow = ai.defineFlow(
  {
    name: 'smartMergeSuggestionsFlow',
    inputSchema: SmartMergeSuggestionsInputSchema,
    outputSchema: SmartMergeSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
