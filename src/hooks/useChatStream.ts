"use client";

import { useEffect } from "react";
import { useChatStore } from "@/store/chatStore";

async function readErrorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: string };
    if (typeof data.error === "string") return data.error;
  } catch {
    // ignore
  }
  return `The assistant returned an error (${response.status}).`;
}

export function useChatStream(threadId: string | null) {
  const streamingId = useChatStore((state) => {
    if (!threadId) return null;
    const thread = state.threads.find((t) => t.id === threadId);
    return thread?.messages.find((m) => m.isStreaming)?.id ?? null;
  });
  const appendChunk = useChatStore((state) => state.appendChunk);
  const finishStream = useChatStore((state) => state.finishStream);

  useEffect(() => {
    if (!threadId || !streamingId) return;

    let cancelled = false;
    let completed = false;
    const controller = new AbortController();

    const thread = useChatStore.getState().threads.find((t) => t.id === threadId);
    const index = thread?.messages.findIndex((m) => m.id === streamingId) ?? -1;
    const history =
      thread && index > 0
        ? thread.messages.slice(0, index).map((m) => ({ role: m.role, content: m.content }))
        : [];

    const documentIds = thread?.messages.slice(0, index).flatMap((message) =>
      (message.attachments ?? []).flatMap((attachment) => attachment.documentId ? [attachment.documentId] : []),
    );

    (async () => {
      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: history, documentIds }),
          signal: controller.signal,
        });

        if (!response.ok) {
          if (!cancelled) {
            appendChunk(threadId, streamingId, await readErrorMessage(response));
          }
          return;
        }

        if (!response.body) return;

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          if (chunk && !cancelled) appendChunk(threadId, streamingId, chunk);
        }
      } catch {
        if (!cancelled) {
          appendChunk(threadId, streamingId, "\n\n(Unable to reach the assistant. Please try again.)");
        }
      } finally {
        completed = true;
        if (!cancelled) finishStream(threadId, streamingId);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
      if (!completed) finishStream(threadId, streamingId);
    };
  }, [threadId, streamingId, appendChunk, finishStream]);
}
