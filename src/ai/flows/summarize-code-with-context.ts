'use server';
/**
 * @fileOverview Summarizes a set of code files to provide a quick understanding of their functionality.
 *
 * - summarizeCodeWithContext - A function that takes file contents as input and returns a summary of the code.
 * - SummarizeCodeWithContextInput - The input type for the summarizeCodeWithContext function.
 * - SummarizeCodeWithContextOutput - The return type for the summarizeCodeWithContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeCodeWithContextInputSchema = z.object({
  files: z.array(
    z.object({
      path: z.string().describe('The path to the file.'),
      content: z.string().describe('The content of the file.'),
    })
  ).describe('An array of files to summarize.'),
  instruction: z.string().describe('The instruction for the LLM.'),
});
export type SummarizeCodeWithContextInput = z.infer<typeof SummarizeCodeWithContextInputSchema>;

const SummarizeCodeWithContextOutputSchema = z.object({
  summary: z.string().describe('A summary of the code functionality.'),
});
export type SummarizeCodeWithContextOutput = z.infer<typeof SummarizeCodeWithContextOutputSchema>;

export async function summarizeCodeWithContext(input: SummarizeCodeWithContextInput): Promise<SummarizeCodeWithContextOutput> {
  return summarizeCodeWithContextFlow(input);
}

const summarizeCodeWithContextPrompt = ai.definePrompt({
  name: 'summarizeCodeWithContextPrompt',
  input: {schema: SummarizeCodeWithContextInputSchema},
  output: {schema: SummarizeCodeWithContextOutputSchema},
  prompt: `You are an AI coding assistant that summarizes code functionality based on provided file contents. Use ONLY the provided file contents to create the summary. Adhere to the user provided instructions.

INSTRUCTION:
{{instruction}}

CONTEXT:
{{#each files}}
---FILE: {{this.path}}---
{{{this.content}}}
{{/each}}`,
});

const summarizeCodeWithContextFlow = ai.defineFlow(
  {
    name: 'summarizeCodeWithContextFlow',
    inputSchema: SummarizeCodeWithContextInputSchema,
    outputSchema: SummarizeCodeWithContextOutputSchema,
  },
  async input => {
    const {output} = await summarizeCodeWithContextPrompt(input);
    return output!;
  }
);
