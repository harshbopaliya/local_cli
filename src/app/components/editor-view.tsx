
'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { FileText, Wand2 } from 'lucide-react';

type EditorViewProps = {
  fileName: string;
  content: string;
  onContentChange: (content: string) => void;
  instruction: string;
  onInstructionChange: (instruction: string) => void;
  isLoading: boolean;
};

export default function EditorView({
  fileName,
  content,
  onContentChange,
  instruction,
  onInstructionChange,
  isLoading
}: EditorViewProps) {
  return (
    <Card className="flex flex-col h-full border-x-0 rounded-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg font-headline">
          <FileText className="w-6 h-6 text-accent" />
          {fileName}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4 overflow-hidden">
        <div className="flex-grow rounded-md bg-secondary/30 relative">
          <Textarea
            value={content}
            onChange={e => onContentChange(e.target.value)}
            className="w-full h-full font-code text-[14px] leading-6 resize-none bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            placeholder="File content appears here..."
            disabled={isLoading}
          />
        </div>
        <div className="relative">
          <Wand2 className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            value={instruction}
            onChange={e => onInstructionChange(e.target.value)}
            placeholder="Enter your instruction for the AI..."
            className="pl-10"
            disabled={isLoading}
          />
        </div>
      </CardContent>
    </Card>
  );
}
