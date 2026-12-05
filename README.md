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

## Running it locally

Setup steps coming soon.

## License

MIT
