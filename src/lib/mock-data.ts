
export type File = string;
export type Directory = { [key: string]: File | Directory };
export type FileSystem = Directory;

export const MOCK_FILE_SYSTEM: FileSystem = {
  'src': {
    'app': {
      'page.tsx': `import CodingWorkspace from '@/app/components/coding-workspace';

export default function Home() {
  return <CodingWorkspace />;
}`,
      'layout.tsx': `import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CodePilot Local',
  description: 'A local AI coding agent.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}`,
    },
    'components': {
        'coding-workspace.tsx': `// The main component for the coding workspace UI.
// Manages state and orchestrates interactions between sidebar, editor, and AI panel.
`,
        'app-sidebar.tsx': `// Sidebar component with model selection and file tree.`
    },
    'lib': {
        'utils.ts': `import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}`
    }
  },
  'package.json': `{
  "name": "codepilot-local",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}`
};

export const MOCK_MODELS: string[] = ['llama3:latest', 'codegemma:latest', 'starcoder2:latest', 'mistral:latest'];
