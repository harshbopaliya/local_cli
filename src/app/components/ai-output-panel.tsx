
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, ClipboardCopy, LoaderCircle } from 'lucide-react';

type AiOutputPanelProps = {
  output: string;
  isLoading: boolean;
  onApplyChanges: () => void;
  rawOutput: string;
};

export default function AiOutputPanel({ output, isLoading, onApplyChanges, rawOutput }: AiOutputPanelProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(rawOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="flex flex-col h-full border-l-0 rounded-l-none">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-lg font-headline">
          <Bot className="w-6 h-6 text-accent" />
          AI Output
        </CardTitle>
        {rawOutput && !isLoading && (
          <Button variant="ghost" size="icon" onClick={handleCopy}>
            <ClipboardCopy className="w-5 h-5" />
            <span className="sr-only">Copy</span>
          </Button>
        )}
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4 overflow-hidden">
        <ScrollArea className="flex-grow h-0">
          <div className="relative p-4 rounded-md bg-secondary/30 min-h-full">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-secondary/30 z-10">
                <LoaderCircle className="w-8 h-8 animate-spin text-accent" />
              </div>
            )}
            <pre className="font-code text-sm whitespace-pre-wrap break-words">
              <code>{output}</code>
            </pre>
            {!isLoading && !output && (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <p>AI output will appear here.</p>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="flex-shrink-0">
          <Button
            className="w-full"
            onClick={onApplyChanges}
            disabled={isLoading || !rawOutput}
          >
            Apply Changes
          </Button>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Note: This will update the editor content. File writing is disabled.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
