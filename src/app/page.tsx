"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { streamChat } from "@/ai/chat";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("codegemma");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setResult("");

    try {
      const stream = await streamChat({
        model: model,
        prompt: prompt,
      });

      let fullResponse = "";
      for await (const chunk of stream) {
        fullResponse += chunk;
        setResult(fullResponse);
      }
    } catch (error) {
      console.error("Error generating response:", error);
      setResult("Sorry, I ran into an error. Please check the console.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background text-foreground">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle className="text-center">Local AI Copilot</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid w-full gap-2">
            <Textarea
              placeholder="Enter your prompt here to generate code or text..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="min-h-[150px] text-base"
              disabled={isGenerating}
            />
            <div className="flex justify-between items-center">
              <Select value={model} onValueChange={setModel} disabled={isGenerating}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="llama3">llama3</SelectItem>
                  <SelectItem value="codegemma">codegemma</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleGenerate} disabled={isGenerating}>
                {isGenerating ? "Generating..." : "Generate"}
              </Button>
            </div>
          </div>

          <div className="w-full mt-4">
            <h3 className="text-lg font-semibold mb-2">Result</h3>
            <ScrollArea className="h-[400px] w-full rounded-md border p-4 bg-muted">
              <pre className="whitespace-pre-wrap text-sm">{result || "Your generated content will appear here."}</pre>
              {isGenerating && !result && (
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 bg-foreground rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                  <div className="h-2 w-2 bg-foreground rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                  <div className="h-2 w-2 bg-foreground rounded-full animate-pulse"></div>
                </div>
              )}
            </ScrollArea>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
