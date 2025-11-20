
'use client';

import React, { useState } from 'react';
import { Folder, FolderOpen, FileText, ChevronRight } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import type { FileSystem } from '@/lib/mock-data';

type FileTreeProps = {
  data: FileSystem;
  selectedFiles: Set<string>;
  onFileSelect: (path: string, checked: boolean) => void;
  onFileNodeClick: (path: string) => void;
  level?: number;
  pathPrefix?: string;
};

export default function FileTree({
  data,
  selectedFiles,
  onFileSelect,
  onFileNodeClick,
  level = 0,
  pathPrefix = '',
}: FileTreeProps) {
  const entries = Object.entries(data);

  return (
    <div className="text-sm">
      {entries.map(([name, content]) => {
        const currentPath = pathPrefix ? `${pathPrefix}/${name}` : name;
        const isDirectory = typeof content === 'object' && content !== null;

        if (isDirectory) {
          return (
            <DirectoryNode
              key={currentPath}
              name={name}
              path={currentPath}
              content={content as FileSystem}
              selectedFiles={selectedFiles}
              onFileSelect={onFileSelect}
              onFileNodeClick={onFileNodeClick}
              level={level}
            />
          );
        } else {
          return (
            <FileNode
              key={currentPath}
              name={name}
              path={currentPath}
              isSelected={selectedFiles.has(currentPath)}
              onSelect={(checked) => onFileSelect(currentPath, checked)}
              onClick={() => onFileNodeClick(currentPath)}
              level={level}
            />
          );
        }
      })}
    </div>
  );
}

type DirectoryNodeProps = {
  name: string;
  path: string;
  content: FileSystem;
  selectedFiles: Set<string>;
  onFileSelect: (path: string, checked: boolean) => void;
  onFileNodeClick: (path: string) => void;
  level: number;
};

function DirectoryNode({
  name,
  path,
  content,
  selectedFiles,
  onFileSelect,
  onFileNodeClick,
  level,
}: DirectoryNodeProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div>
      <div
        className="flex items-center gap-2 p-1 rounded-md hover:bg-accent/50 cursor-pointer"
        style={{ paddingLeft: `${level * 1.5 + 0.25}rem` }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <ChevronRight
          className={cn('h-4 w-4 shrink-0 transition-transform duration-200', isOpen && 'rotate-90')}
        />
        {isOpen ? <FolderOpen className="h-4 w-4 text-accent" /> : <Folder className="h-4 w-4 text-accent" />}
        <span>{name}</span>
      </div>
      {isOpen && (
        <FileTree
          data={content}
          selectedFiles={selectedFiles}
          onFileSelect={onFileSelect}
          onFileNodeClick={onFileNodeClick}
          level={level + 1}
          pathPrefix={path}
        />
      )}
    </div>
  );
}

type FileNodeProps = {
  name: string;
  path: string;
  isSelected: boolean;
  onSelect: (checked: boolean) => void;
  onClick: () => void;
  level: number;
};

function FileNode({ name, path, isSelected, onSelect, onClick, level }: FileNodeProps) {
  return (
    <div
      className="flex items-center gap-2 p-1 rounded-md hover:bg-accent/50 group"
      style={{ paddingLeft: `${level * 1.5 + 0.25}rem` }}
    >
      <Checkbox
        id={path}
        checked={isSelected}
        onCheckedChange={(checked) => onSelect(!!checked)}
        className="mt-0.5"
      />
      <div className="flex items-center gap-2 flex-grow cursor-pointer" onClick={onClick}>
        <FileText className="h-4 w-4 text-muted-foreground" />
        <label htmlFor={path} className="cursor-pointer flex-grow">
          {name}
        </label>
      </div>
    </div>
  );
}
