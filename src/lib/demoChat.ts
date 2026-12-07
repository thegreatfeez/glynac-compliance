import { mockCitations } from "@/data/mockCitations";
import type { DocFile } from "@/types/document";

const sampleReview = "Review the claim in context and check whether the risks are prominent. If there is an unqualified promise of a return, route it to a compliance officer before publication.";

export function demoReply(prompt: string, documents: DocFile[]): string {
  const retention = /\b(retention|records|17a-4)\b/i.test(prompt);
  const citationId = retention ? "SEC-17a-4" : "FINRA-2210";
  const document = documents.at(-1);
  const flaggedText = document?.flaggedText;
  const finding = flaggedText
    ? `The selected sample flags this statement: “${flaggedText}”\n\n`
    : document ? `Reviewing the sample **${document.name}**.\n\n` : "";
  const guidance = retention
    ? "Identify the record type and confirm the retention schedule and electronic preservation controls."
    : sampleReview;
  return `**Demo review**\n\n${finding}${guidance}\n\nRelated reference: [[cite:${mockCitations[citationId].id}]].`;
}

export function streamDemoReply(reply: string, signal: AbortSignal): Response {
  const chunks = reply.match(/[\s\S]{1,10}/g) ?? [];
  const encoder = new TextEncoder();
  let index = 0;
  return new Response(new ReadableStream<Uint8Array>({
    async pull(controller) {
      await new Promise((resolve) => setTimeout(resolve, 22));
      if (signal.aborted || index >= chunks.length) {
        controller.close();
        return;
      }
      controller.enqueue(encoder.encode(chunks[index++]));
    },
  }), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
