
'use client';

import React, { useState, useCallback, useEffect } from 'react';
import AppSidebar from './app-sidebar';
import EditorView from './editor-view';
import AiOutputPanel from './ai-output-panel';
import { Separator } from '@/components/ui/separator';
import { MOCK_FILE_SYSTEM, MOCK_MODELS } from '@/lib/mock-data';
import type { FileSystem, File, Directory } from '@/lib/mock-data';
import { generateCode } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useTypewriter } from '@/hooks/use-typewriter';

function getFileContent(path: string, fs: FileSystem): string | null {
  const parts = path.split('/').filter(p => p);
  let current: File | Directory | undefined = fs;

  for (const part of parts) {
    if (typeof current !== 'object' || current === null) return null;
    current = (current as Directory)[part];
  }

  return typeof current === 'string' ? current : null;
}

export default function CodingWorkspace() {
  const { toast } = useToast();
  const [activeFilePath, setActiveFilePath] = useState<string>('src/app/page.tsx');
  const [editorContent, setEditorContent] = useState<string>('');
  const [instruction, setInstruction] = useState<string>('');
  const [selectedFiles, setSelectedFiles] = useState<Set<string>>(() => new Set(['src/app/page.tsx']));
  const [selectedModel, setSelectedModel] = useState<string>(MOCK_MODELS[0]);
  const [aiRawOutput, setAiRawOutput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const aiTypedOutput = useTypewriter(aiRawOutput, 10);

  const loadFileContent = useCallback((path: string) => {
    const content = getFileContent(path, MOCK_FILE_SYSTEM);
    if (content !== null) {
      setEditorContent(content);
      setActiveFilePath(path);
    } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: `File not found: ${path}`,
        });
    }
  }, [toast]);
  
  useEffect(() => {
    loadFileContent(activeFilePath);
  }, [loadFileContent, activeFilePath]);

  const handleFileNodeClick = (path: string) => {
    loadFileContent(path);
  };

  const handleFileSelect = (path: string, isSelected: boolean) => {
    setSelectedFiles(prev => {
      const newSet = new Set(prev);
      if (isSelected) {
        newSet.add(path);
      } else {
        newSet.delete(path);
      }
      return newSet;
    });
  };

  const handleGenerate = useCallback(async () => {
    if (!instruction.trim()) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Please provide an instruction.',
      });
      return;
    }

    setIsLoading(true);
    setAiRawOutput('');

    const contextFiles = Array.from(selectedFiles).map(path => ({
      path,
      content: getFileContent(path, MOCK_FILE_SYSTEM) || '',
    }));

    const input = {
      model: selectedModel,
      path: activeFilePath,
      instruction,
      context: {
        files: contextFiles,
        folders: [],
        metadata: {
          workspace_root: '/',
          selected_files_count: selectedFiles.size,
        },
      },
    };

    const result = await generateCode(input);
    setIsLoading(false);

    if (result.success) {
      setAiRawOutput(result.data);
    } else {
      setAiRawOutput(`Error: ${result.error}`);
      toast({
        variant: 'destructive',
        title: 'AI Generation Failed',
        description: result.error,
      });
    }
  }, [instruction, selectedFiles, selectedModel, activeFilePath, toast]);

  const handleApplyChanges = () => {
    if (aiRawOutput) {
      setEditorContent(aiRawOutput);
      toast({
        title: "Changes Applied",
        description: "Editor content has been updated.",
      })
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-background text-foreground overflow-hidden">
      <main className="flex-grow flex min-h-0">
        <div className="w-[350px] flex-shrink-0">
          <AppSidebar
            models={MOCK_MODELS}
            selectedModel={selectedModel}
            onModelChange={setSelectedModel}
            fileSystem={MOCK_FILE_SYSTEM}
            selectedFiles={selectedFiles}
            onFileSelect={handleFileSelect}
            onFileNodeClick={handleFileNodeClick}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
        </div>
        <Separator orientation="vertical" />
        <div className="flex-grow flex flex-col min-w-0">
          <EditorView
            fileName={activeFilePath}
            content={editorContent}
            onContentChange={setEditorContent}
            instruction={instruction}
            onInstructionChange={setInstruction}
            isLoading={isLoading}
          />
        </div>
        <Separator orientation="vertical" />
        <div className="w-[500px] flex-shrink-0">
          <AiOutputPanel
            output={aiTypedOutput}
            rawOutput={aiRawOutput}
            isLoading={isLoading}
            onApplyChanges={handleApplyChanges}
          />
        </div>
      </main>
    </div>
  );
}
