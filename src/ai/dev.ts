import { config } from 'dotenv';
config();

import '@/ai/flows/generate-code-from-prompt.ts';
import '@/ai/flows/refactor-selected-code.ts';
import '@/ai/flows/summarize-code-with-context.ts';