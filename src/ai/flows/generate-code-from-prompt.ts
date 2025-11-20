'use server';

/**
 * @fileOverview A code generation AI agent.
 *
 * - generateCodeFromPrompt - A function that handles the code generation process.
 * - GenerateCodeFromPromptInput - The input type for the generateCodeFromPrompt function.
 * - GenerateCodeFromPromptOutput - The return type for the generateCodeFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FileSchema = z.object({
  path: z.string().describe('The path to the file.'),
  content: z.string().describe('The content of the file.'),
});

const ContextSchema = z.object({
  files: z.array(FileSchema).describe('An array of file objects representing the context.'),
  folders: z
    .array(z.object({path: z.string(), files: z.array(z.string())}))
    .describe('An array of folder objects representing the context.'),
  metadata: z
    .object({workspace_root: z.string(), selected_files_count: z.number()})
    .describe('Metadata about the workspace.'),
});

const GenerateCodeFromPromptInputSchema = z.object({
  model: z.string().describe('The name of the language model to use.'),
  path: z.string().describe('The path to the target file.'),
  instruction: z.string().describe('The user instruction for code generation.'),
  context: ContextSchema.describe('The context for code generation.'),
  options: z
    .object({contextLines: z.number(), stream: z.boolean()})
    .describe('Options for code generation.'),
});
export type GenerateCodeFromPromptInput = z.infer<typeof GenerateCodeFromPromptInputSchema>;

const GenerateCodeFromPromptOutputSchema = z.string().describe('The generated code.');
export type GenerateCodeFromPromptOutput = z.infer<typeof GenerateCodeFromPromptOutputSchema>;

export async function generateCodeFromPrompt(
  input: GenerateCodeFromPromptInput
): Promise<GenerateCodeFromPromptOutput> {
  return generateCodeFromPromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeFromPromptPrompt',
  input: {schema: GenerateCodeFromPromptInputSchema},
  output: {schema: GenerateCodeFromPromptOutputSchema},
  prompt: `You are a coding engine. Return ONLY the code requested. Do not wrap in markdown \`\`\` blocks unless asked. Do not chat. Use ONLY the instruction and the provided context. Do NOT attempt to read environment files, system files, hidden files, or any file not explicitly supplied in the context. If a requested change requires accessing files not provided, respond with "REFUSE: cannot access hidden files or environment".

INSTRUCTION:
{{{instruction}}}

CONTEXT:
{{#each context.files}}
---FILE: {{this.path}}---
{{{this.content}}}
{{/each}}
END`,
});

const generateCodeFromPromptFlow = ai.defineFlow(
  {
    name: 'generateCodeFromPromptFlow',
    inputSchema: GenerateCodeFromPromptInputSchema,
    outputSchema: GenerateCodeFromPromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
