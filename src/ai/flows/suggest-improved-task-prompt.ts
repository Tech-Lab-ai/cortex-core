// src/ai/flows/suggest-improved-task-prompt.ts
'use server';
/**
 * @fileOverview This file defines a Genkit flow that suggests improvements to a task prompt using AI.
 *
 * @module ai/flows/suggest-improved-task-prompt
 *
 * @interface SuggestImprovedTaskPromptInput - The input type for the suggestImprovedTaskPrompt function.
 *
 * @interface SuggestImprovedTaskPromptOutput - The output type for the suggestImprovedTaskPrompt function.
 *
 * @function suggestImprovedTaskPrompt - A function that takes a task prompt as input and returns suggestions for improvement.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestImprovedTaskPromptInputSchema = z.object({
  originalTaskPrompt: z
    .string()
    .describe('The original task prompt that needs improvement.'),
});
export type SuggestImprovedTaskPromptInput = z.infer<
  typeof SuggestImprovedTaskPromptInputSchema
>;

const SuggestImprovedTaskPromptOutputSchema = z.object({
  suggestedImprovedPrompt: z
    .string()
    .describe('The AI suggested improved prompt for the task.'),
});
export type SuggestImprovedTaskPromptOutput = z.infer<
  typeof SuggestImprovedTaskPromptOutputSchema
>;

export async function suggestImprovedTaskPrompt(
  input: SuggestImprovedTaskPromptInput
): Promise<SuggestImprovedTaskPromptOutput> {
  return suggestImprovedTaskPromptFlow(input);
}

const suggestImprovedTaskPromptPrompt = ai.definePrompt({
  name: 'suggestImprovedTaskPromptPrompt',
  input: {schema: SuggestImprovedTaskPromptInputSchema},
  output: {schema: SuggestImprovedTaskPromptOutputSchema},
  prompt: `You are an AI assistant designed to help improve task prompts. Given the original task prompt, suggest a revised prompt that is clearer, more specific, and more likely to produce a confident decision.

Original Task Prompt: {{{originalTaskPrompt}}}

Improved Task Prompt Suggestion:`,
});

const suggestImprovedTaskPromptFlow = ai.defineFlow(
  {
    name: 'suggestImprovedTaskPromptFlow',
    inputSchema: SuggestImprovedTaskPromptInputSchema,
    outputSchema: SuggestImprovedTaskPromptOutputSchema,
  },
  async input => {
    const {output} = await suggestImprovedTaskPromptPrompt(input);
    return output!;
  }
);
