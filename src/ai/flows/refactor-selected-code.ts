'use server';

/**
 * @fileOverview Refactors selected code based on a given instruction.
 *
 * - refactorSelectedCode - A function that handles the code refactoring process.
 * - RefactorSelectedCodeInput - The input type for the refactorSelectedCode function.
 * - RefactorSelectedCodeOutput - The return type for the refactorSelectedCode function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefactorSelectedCodeInputSchema = z.object({
  code: z.string().describe('The code to be refactored.'),
  instruction: z.string().describe('The instruction for refactoring the code.'),
});
export type RefactorSelectedCodeInput = z.infer<typeof RefactorSelectedCodeInputSchema>;

const RefactorSelectedCodeOutputSchema = z.object({
  refactoredCode: z.string().describe('The refactored code.'),
});
export type RefactorSelectedCodeOutput = z.infer<typeof RefactorSelectedCodeOutputSchema>;

export async function refactorSelectedCode(input: RefactorSelectedCodeInput): Promise<RefactorSelectedCodeOutput> {
  return refactorSelectedCodeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refactorSelectedCodePrompt',
  input: {schema: RefactorSelectedCodeInputSchema},
  output: {schema: RefactorSelectedCodeOutputSchema},
  prompt: `You are a coding engine. Refactor the following code based on the instruction provided. Return ONLY the refactored code. Do not wrap in markdown \`\`\` blocks unless asked. Do not chat. Use ONLY the instruction and the provided code.\n\nINSTRUCTION:\n{{{instruction}}}\n\nCODE:\n{{{code}}}`,
});

const refactorSelectedCodeFlow = ai.defineFlow(
  {
    name: 'refactorSelectedCodeFlow',
    inputSchema: RefactorSelectedCodeInputSchema,
    outputSchema: RefactorSelectedCodeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

