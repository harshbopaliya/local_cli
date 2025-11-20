
'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Code2, Sparkles } from 'lucide-react';
import FileTree from './file-tree';
import type { FileSystem } from '@/lib/mock-data';

type AppSidebarProps = {
  models: string[];
  selectedModel: string;
  onModelChange: (model: string) => void;
  fileSystem: FileSystem;
  selectedFiles: Set<string>;
  onFileSelect: (path: string, isSelected: boolean) => void;
  onFileNodeClick: (path: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
};

export default function AppSidebar({
  models,
  selectedModel,
  onModelChange,
  fileSystem,
  selectedFiles,
  onFileSelect,
  onFileNodeClick,
  onGenerate,
  isLoading,
}: AppSidebarProps) {
  return (
    <Card className="flex flex-col h-full border-r-0 rounded-r-none">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-xl">
          <Code2 className="w-7 h-7 text-primary" />
          CodePilot Local
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4 overflow-hidden">
        <div className="space-y-2">
          <label className="text-sm font-medium text-muted-foreground">Model</label>
          <Select value={selectedModel} onValueChange={onModelChange} disabled={isLoading}>
            <SelectTrigger>
              <SelectValue placeholder="Select a model" />
            </SelectTrigger>
            <SelectContent>
              {models.map(model => (
                <SelectItem key={model} value={model}>
                  {model}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex-grow flex flex-col gap-2 overflow-hidden">
          <label className="text-sm font-medium text-muted-foreground">Workspace Context</label>
          <div className="flex-grow rounded-md border bg-secondary/30 overflow-hidden">
            <ScrollArea className="h-full p-2">
              <FileTree
                data={fileSystem}
                selectedFiles={selectedFiles}
                onFileSelect={onFileSelect}
                onFileNodeClick={onFileNodeClick}
              />
            </ScrollArea>
          </div>
        </div>
        <Button onClick={onGenerate} disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
          <Sparkles className="mr-2 h-4 w-4" />
          {isLoading ? 'Generating...' : 'Generate'}
        </Button>
      </CardContent>
    </Card>
  );
}
