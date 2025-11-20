"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { streamChat } from "@/ai/chat";

interface Message {
  role: "user" | "ai";
  content: string;
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [model, setModel] = useState("llama3");
  const [isGenerating, setIsGenerating] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const handleSend = async () => {
    if (!input.trim()) return;

    const newMessages: Message[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    const currentInput = input;
    setInput("");
    setIsGenerating(true);

    try {
      const stream = await streamChat({
        model: model,
        prompt: currentInput,
      });

      let aiResponse = "";
      setMessages((prev) => [...prev, { role: "ai", content: "" }]);

      for await (const chunk of stream) {
        aiResponse += chunk;
        setMessages((prev) => {
          const lastMessage = prev[prev.length - 1];
          if (lastMessage.role === "ai") {
            return [
              ...prev.slice(0, -1),
              { role: "ai", content: aiResponse },
            ];
          }
          return prev;
        });
      }
    } catch (error) {
      console.error("Error generating response:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "Sorry, I ran into an error. Please check the console.",
        },
      ]);
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background text-foreground">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-center">Local AI Chat</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[500px] w-full pr-4" ref={scrollAreaRef}>
            <div className="flex flex-col gap-4">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-2.5 ${
                    msg.role === "user" ? "justify-end" : ""
                  }`}
                >
                  <div
                    className={`flex flex-col gap-1 w-full max-w-[70%] leading-1.5 p-4 border-gray-200 rounded-xl ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm font-normal">{msg.content}</p>
                  </div>
                </div>
              ))}
              {isGenerating && messages[messages.length -1].role === 'user' && (
                 <div className="flex items-start gap-2.5">
                    <div className="flex flex-col gap-1 w-full max-w-[70%] leading-1.5 p-4 border-gray-200 rounded-xl bg-muted">
                        <p className="text-sm font-normal">...</p>
                    </div>
                 </div>
              )}
            </div>
          </ScrollArea>
          <div className="mt-4 flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !isGenerating && handleSend()}
              placeholder="Type your message..."
              disabled={isGenerating}
            />
            <Select value={model} onValueChange={setModel} disabled={isGenerating}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select model" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="llama3">llama3</SelectItem>
                <SelectItem value="codegemma">codegemma</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleSend} disabled={isGenerating}>
              Send
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
