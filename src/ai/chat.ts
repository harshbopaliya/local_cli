'use server';

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const ChatInputSchema = z.object({
  model: z.string(),
  prompt: z.string(),
});

export const streamChat = ai.defineFlow(
  {
    name: 'streamChat',
    inputSchema: ChatInputSchema,
    outputSchema: z.string().stream(),
  },
  async ({model, prompt}) => {
    const {stream} = await ai.generateStream({
      model: model,
      prompt: prompt,
    });
    return stream.pipe(chunk => chunk.text);
  }
);
