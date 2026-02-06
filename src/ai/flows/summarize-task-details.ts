'use server';

/**
 * @fileOverview Summarizes complex task details for quick understanding.
 *
 * - summarizeTaskDetails - A function that summarizes the details of a task.
 * - SummarizeTaskDetailsInput - The input type for the summarizeTaskDetails function.
 * - SummarizeTaskDetailsOutput - The return type for the summarizeTaskDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTaskDetailsInputSchema = z.object({
  taskDetails: z.string().describe('The detailed description of the task.'),
});
export type SummarizeTaskDetailsInput = z.infer<
  typeof SummarizeTaskDetailsInputSchema
>;

const SummarizeTaskDetailsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the task details.'),
});
export type SummarizeTaskDetailsOutput = z.infer<
  typeof SummarizeTaskDetailsOutputSchema
>;

export async function summarizeTaskDetails(
  input: SummarizeTaskDetailsInput
): Promise<SummarizeTaskDetailsOutput> {
  return summarizeTaskDetailsFlow(input);
}

const summarizeTaskDetailsPrompt = ai.definePrompt({
  name: 'summarizeTaskDetailsPrompt',
  input: {schema: SummarizeTaskDetailsInputSchema},
  output: {schema: SummarizeTaskDetailsOutputSchema},
  prompt: `You are an expert at summarizing complex tasks into a few sentences.

  Please provide a brief summary of the task details below:

  Task Details: {{{taskDetails}}} `,
});

const summarizeTaskDetailsFlow = ai.defineFlow(
  {
    name: 'summarizeTaskDetailsFlow',
    inputSchema: SummarizeTaskDetailsInputSchema,
    outputSchema: SummarizeTaskDetailsOutputSchema,
  },
  async input => {
    const {output} = await summarizeTaskDetailsPrompt(input);
    return output!;
  }
);
