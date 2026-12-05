import type { Citation } from "@/types/chat";

export const mockCitations: Record<string, Citation> = {
  "FINRA-2210": {
    id: "FINRA-2210",
    label: "FINRA Rule 2210 § 4",
    source: "FINRA Regulatory Notice 19-31",
    excerpt:
      "Communications with the public must be fair, balanced, and not misleading, and must provide a sound basis for evaluating the facts regarding any security.",
    link: "https://www.finra.org/rules-guidance/rulebooks/finra-rules/2210",
  },
  "SEC-17a-4": {
    id: "SEC-17a-4",
    label: "SEC Rule 17a-4",
    source: "SEC Exchange Act Rule 17a-4",
    excerpt:
      "Broker-dealers must preserve electronic records in a non-rewritable, non-erasable (WORM) format for the prescribed retention period.",
    link: "https://www.sec.gov/rules/final/34-44238.htm",
  },
};
