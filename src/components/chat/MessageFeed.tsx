"use client";

import { useEffect, useRef } from "react";
import { Bot } from "lucide-react";
import type { Message } from "@/types/chat";
import { MessageBubble } from "./MessageBubble";
import { QuickPrompts } from "./QuickPrompts";

type Props = {
  messages: Message[];
  matchingIds: string[];
  activeMatchId: string | null;
  onPrompt: (prompt: string) => void;
};

export function MessageFeed({ messages, matchingIds, activeMatchId, onPrompt }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const last = messages[messages.length - 1];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length, last?.content]);

  useEffect(() => {
    if (activeMatchId) {
      document.getElementById(`message-${activeMatchId}`)?.scrollIntoView({ block: "center" });
    }
  }, [activeMatchId]);

  if (messages.length === 0) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto p-6">
        <div className="max-w-md text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-selection text-accent">
            <Bot size={24} />
          </span>
          <h2 className="mt-4 text-lg font-semibold">Compliance AI Assistant</h2>
          <p className="mt-1 text-sm text-muted">
            Ask about rules, disclosures and retention. Responses are simulated and not verified advice.
          </p>
          <div className="mt-5">
            <QuickPrompts onPrompt={onPrompt} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-4">
      <div className="mx-auto max-w-3xl space-y-4">
        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            isMatch={matchingIds.includes(message.id)}
            isActiveMatch={message.id === activeMatchId}
          />
        ))}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
