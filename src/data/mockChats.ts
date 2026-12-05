import type { Thread } from "@/types/chat";

export const mockThreads: Thread[] = [
  {
    id: "1",
    title: "Agreement review",
    pinned: true,
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Does Section 4 of the investment agreement violate FINRA-2210?",
        createdAt: Date.now() - 1000000,
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "Based on the mock data, Section 4 has **two disclosure gaps** to review:\n\n- Guaranteed return language is not clearly qualified\n- Risk factors are buried in the appendix\n\nSee [[cite:FINRA-2210]] for the communication standard.",
        createdAt: Date.now() - 900000,
      },
    ],
    createdAt: Date.now() - 1000000,
    updatedAt: Date.now() - 900000,
  },
  {
    id: "2",
    title: "Risk disclosures",
    pinned: false,
    messages: [
      {
        id: "m1",
        role: "user",
        content: "What are the key risk disclosures?",
        createdAt: Date.now() - 1000000,
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "The key risk disclosures include potential risks and uncertainties that may affect performance.",
        createdAt: Date.now() - 900000,
      },
      {
        id: "m3",
        role: "user",
        content: "Can you explain the risk factors in more detail?",
        createdAt: Date.now() - 800000,
      },
    ],
    createdAt: Date.now() - 1000000,
    updatedAt: Date.now() - 900000,
  },
  {
    id: "3",
    title: "Record retention",
    pinned: false,
    messages: [
      {
        id: "m1",
        role: "user",
        content: "What is the record retention policy?",
        createdAt: Date.now() - 86400000,
      },
      {
        id: "m2",
        role: "assistant",
        content: "The policy specifies how long each record type must be kept. See [[cite:SEC-17a-4]].",
        createdAt: Date.now() - 86400000,
      },
    ],
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000,
  },
  {
    id: "4",
    title: "Policy review",
    pinned: false,
    messages: [
      {
        id: "m1",
        role: "user",
        content: "Can you review the current compliance policy?",
        createdAt: Date.now() - 259200000,
      },
      {
        id: "m2",
        role: "assistant",
        content:
          "Sure, here is a summary:\n\n| Area | Status |\n| :--- | :--- |\n| Communications | Needs review |\n| Recordkeeping | Compliant |",
        createdAt: Date.now() - 259200000,
      },
    ],
    createdAt: Date.now() - 259200000,
    updatedAt: Date.now() - 259200000,
  },
];
