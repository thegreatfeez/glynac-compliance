# Glynac Compliance

Glynac is a demo workspace for wealth-management compliance teams. It brings document review, an AI assistant, workflow editing, and administration into one app. A reviewer can inspect a flagged claim in a fund document, ask the assistant about a related rule, and map how that claim should be escalated. An admin can review the resulting activity from the same workspace.

## What’s inside

| Module | What you can do |
| --- | --- |
| **Data Room** | Browse and organize fund documents, preview flagged passages, edit demo access permissions, and inspect a document’s activity. |
| **AI Assistant** | Run a streaming conversation, reference Data Room samples, open citation cards, and revisit saved chats. |
| **Tree Editor** | Build a workflow from rules, conditions, and actions. Re-parent nodes, validate the graph, and import or export JSON. |
| **Admin Panel** | Explore review metrics, manage demo users and compliance policies, inspect system health and activity, and toggle feature flags. |

## Tech stack

- **Next.js App Router, React, and TypeScript** power the routes, interactive components, and typed models. The server-side `/api/chat` route streams replies and keeps the Groq API key off the client.
- **Tailwind CSS and Lucide** provide the responsive layout, shared light and dark themes, and icons. **Recharts** powers the Admin analytics and system-health charts.
- **Zustand** manages chat and Data Room state. Chats and feature flags persist in browser storage, and a shared React provider collects session audit events across modules.
- **Groq** provides live replies and short, model-generated chat titles when configured. Without a key, the assistant streams sample replies.

Page routes and the API handler live in `src/app`. Module UI lives in `src/components`, sample records in `src/data`, and client stores in `src/store`.

## Run locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). For live chat, copy `.env.example` to `.env.local`, set `GROQ_API_KEY`, and restart the server. Run `npm run lint` and `npm run build` to check the project.

## Try the workflow

1. In **Data Room**, open the sample investment agreement and inspect its flagged clause.
2. In **AI Assistant**, attach the agreement with the Data Room sample picker and ask about FINRA-2210.
3. In **Tree Editor**, add a rule, connect it to a parent, and validate the workflow. Export the JSON to save your changes.
4. In **Admin Panel**, open the activity log to see the chat and tree events. Toggle **Document Preview** and return to the Data Room to see the change.

The workspace uses sample documents and simulated permissions. Document changes and audit events reset on reload. With Groq enabled, prompts and selected Data Room sample excerpts are sent to Groq. Local chat uploads display filename chips only.
