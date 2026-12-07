export type MessageRole = "user" | "assistant";

export type Feedback = "up" | "down";

export type Attachment = {
  id: string;
  name: string;
  size: number;
  type: string;
  documentId?: string;
};

export type Citation = {
  id: string;
  label: string;
  source: string;
  excerpt: string;
  link: string;
};

export type Message = {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: number;
  attachments?: Attachment[];
  feedback?: Feedback | null;
  isStreaming?: boolean;
};

export type Thread = {
  id: string;
  title: string;
  needsTitle?: boolean;
  pinned: boolean;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
};

export type ThreadGroupLabel = "Today" | "Yesterday" | "Last 7 days" | "Older";

export type ThreadGroup = {
  label: ThreadGroupLabel;
  threads: Thread[];
};
