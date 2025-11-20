
'use server';

import { generateCodeFromPrompt } from '@/ai/flows/generate-code-from-prompt';

type FileInfo = {
  path: string;
  content: string;
};

type GenerateCodeInput = {
  instruction: string;
  path: string;
  context: {
    files: FileInfo[];
    folders: any[]; 
    metadata: {
      workspace_root: string;
      selected_files_count: number;
    };
  };
  model: string;
};

export async function generateCode(input: GenerateCodeInput) {
  try {
    const result = await generateCodeFromPrompt({
      ...input,
      options: {
        contextLines: 300, 
        stream: false, 
      },
    });
    return { success: true, data: result };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    console.error('Code generation failed:', errorMessage);
    return { success: false, error: `Failed to generate code. ${errorMessage}` };
  }
}
