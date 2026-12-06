# Lumora

Lumora is a platform where you can upload your documents and ask questions about them. The answers come from your own documents, and each one shows which part of which file it came from, so you can check it yourself.

I'm building this to learn backend and AI engineering properly: how RAG works, how embeddings and vector search work, and what it takes to make an AI app reliable enough for real users. It's still a work in progress.

## What it will do

- Upload PDFs, Word files and text files
- Search your documents by meaning, not just exact words
- Ask questions and get answers with links to the source
- Say "I couldn't find this" instead of making up an answer
- Research mode: break a big question into smaller ones and write a short report with sources

## How it works

When you upload a file, Lumora pulls out the text, splits it into small pieces, and stores each piece along with an embedding (a list of numbers that captures what the text means). When you ask a question, it finds the pieces closest in meaning and gives them to an LLM, which writes the answer using only that text.

## Tech stack

React and TypeScript on the frontend, NestJS on the backend, PostgreSQL with pgvector for storage and search, Redis for caching and background jobs, and Docker and AWS for deployment.

## Project structure

```
lumora/
├── apps/
│   ├── web/                  React + Vite frontend
│   └── api/                  NestJS backend: HTTP API + background worker
│       ├── src/
│       │   ├── main.ts       HTTP entry point
│       │   ├── worker.ts     worker entry point (document ingestion jobs)
│       │   ├── config/       env loading and validation
│       │   ├── database/     Drizzle schema and migrations
│       │   ├── ai/           embedding and LLM providers behind interfaces
│       │   └── modules/
│       │       ├── auth/
│       │       ├── documents/   upload, list, delete, status
│       │       ├── ingestion/   extract, chunk and embed documents
│       │       ├── retrieval/   vector + keyword search
│       │       ├── qa/          answers with citations
│       │       └── research/    multi-step research mode (later)
│       └── evals/            datasets and scripts that measure answer quality
├── packages/
│   └── shared/               types shared by web and api
└── docs/adr/                 architecture decision records
```

**Key decisions**

- **One codebase, two processes.** The API and the worker share code but run as separate processes, so heavy document processing never slows down requests and each can scale on its own.
- **AI providers behind interfaces.** Features call `embed()` and `generate()`, not a vendor SDK, so models can be swapped and tests can use fakes.
- **Retrieval and answering are separate.** They fail in different ways and are measured separately.

## Running it locally

Setup steps coming soon.

## License

MIT
