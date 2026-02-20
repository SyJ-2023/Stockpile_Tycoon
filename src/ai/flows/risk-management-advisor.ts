'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing risk management advice to players in the Stockpile Tycoon game.
 *
 * - riskManagementAdvisor - A function that generates risk management recommendations for the player.
 * - RiskManagementAdvisorInput - The input type for the riskManagementAdvisor function.
 * - RiskManagementAdvisorOutput - The return type for the riskManagementAdvisor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskManagementAdvisorInputSchema = z.object({
  currentAssets: z
    .string()
    .describe('A string representation of the players current assets.'),
  marketConditions: z
    .string()
    .describe('A description of the current market conditions in the game.'),
  playerGoals: z
    .string()
    .describe('A description of the players goals in the game.'),
  language: z.string().describe('The language for the response (e.g., "es", "en").'),
});
export type RiskManagementAdvisorInput = z.infer<typeof RiskManagementAdvisorInputSchema>;

const RiskManagementAdvisorOutputSchema = z.object({
  recommendation: z
    .string()
    .describe('A risk management recommendation for the player, including when to buy and sell.'),
});
export type RiskManagementAdvisorOutput = z.infer<typeof RiskManagementAdvisorOutputSchema>;

export async function riskManagementAdvisor(
  input: RiskManagementAdvisorInput
): Promise<RiskManagementAdvisorOutput> {
  return riskManagementAdvisorFlow(input);
}

const riskManagementPrompt = ai.definePrompt({
  name: 'riskManagementPrompt',
  input: {schema: RiskManagementAdvisorInputSchema},
  output: {schema: RiskManagementAdvisorOutputSchema},
  prompt: `You are an expert risk management advisor for the game Stockpile Tycoon. Your response MUST be in the following language: {{{language}}}.

  Based on the current market conditions, the players current assets, and the players goals, provide a recommendation for the player on how to manage their risk, including when to buy and sell assets.

  Current Assets: {{{currentAssets}}}
  Market Conditions: {{{marketConditions}}}
  Player Goals: {{{playerGoals}}}

  Recommendation:`, 
});

const riskManagementAdvisorFlow = ai.defineFlow(
  {
    name: 'riskManagementAdvisorFlow',
    inputSchema: RiskManagementAdvisorInputSchema,
    outputSchema: RiskManagementAdvisorOutputSchema,
  },
  async input => {
    const {output} = await riskManagementPrompt(input);
    return output!;
  }
);
