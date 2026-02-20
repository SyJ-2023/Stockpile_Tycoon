'use server';

/**
 * @fileOverview A Genkit flow for providing investment suggestions based on market events and asset performance.
 *
 * - investmentDecisionAssistant - A function that provides personalized investment suggestions.
 * - InvestmentDecisionAssistantInput - The input type for the investmentDecisionAssistant function.
 * - InvestmentDecisionAssistantOutput - The return type for the InvestmentDecisionAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InvestmentDecisionAssistantInputSchema = z.object({
  marketEvents: z
    .string()
    .describe('A summary of recent market events and news.'),
  assetPerformance: z
    .string()
    .describe('A summary of the player asset performance.'),
  playerMoney: z.number().describe('The amount of money the player has.'),
  language: z.string().describe('The language for the response (e.g., "es", "en").'),
});

export type InvestmentDecisionAssistantInput = z.infer<
  typeof InvestmentDecisionAssistantInputSchema
>;

const InvestmentDecisionAssistantOutputSchema = z.object({
  investmentSuggestion: z
    .string()
    .describe(
      'A personalized investment suggestion based on the market events and asset performance.'
    ),
  riskAssessment: z.string().describe('An assessment of the risk involved.'),
});

export type InvestmentDecisionAssistantOutput = z.infer<
  typeof InvestmentDecisionAssistantOutputSchema
>;

export async function investmentDecisionAssistant(
  input: InvestmentDecisionAssistantInput
): Promise<InvestmentDecisionAssistantOutput> {
  return investmentDecisionAssistantFlow(input);
}

const investmentDecisionAssistantPrompt = ai.definePrompt({
  name: 'investmentDecisionAssistantPrompt',
  input: {schema: InvestmentDecisionAssistantInputSchema},
  output: {schema: InvestmentDecisionAssistantOutputSchema},
  prompt: `You are a financial advisor providing investment suggestions. Your response MUST be in the following language: {{{language}}}.

  Based on the following market events:
  {{marketEvents}}

  And the player's asset performance:
  {{assetPerformance}}

  And the player's available money:
  {{playerMoney}}

  Provide a personalized investment suggestion and assess the risk involved.
  If the language is 'es', follow the format:
  Sugerencia de Inversión: <suggestion>
  Evaluación de Riesgo: <assessment>
  If the language is 'en', follow the format:
  Investment Suggestion: <suggestion>
  Risk Assessment: <assessment>`,
});

const investmentDecisionAssistantFlow = ai.defineFlow(
  {
    name: 'investmentDecisionAssistantFlow',
    inputSchema: InvestmentDecisionAssistantInputSchema,
    outputSchema: InvestmentDecisionAssistantOutputSchema,
  },
  async input => {
    const {output} = await investmentDecisionAssistantPrompt(input);
    return output!;
  }
);
