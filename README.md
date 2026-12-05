# ✨ Lumora

**Illuminate your knowledge.**

Lumora is an AI-powered research platform. Upload your documents, search them by meaning, and ask questions. You get answers with citations to the exact source passages.

> 🚧 In active development. I'm building this project from scratch to learn production-level backend and AI engineering.

---

## 💡 What makes it different

- **Verifiable citations:** every answer links to the exact passage it came from
- **Honest answers:** it says "not found" instead of making things up
- **Research Mode:** breaks big questions into steps and writes a cited research report
- **Measured quality:** answer accuracy is tested with an evaluation suite

---

## ✨ Features (planned)

- 📄 Upload PDF, DOCX, TXT and Markdown files
- 🔍 Semantic and keyword (hybrid) search
- 🤖 Ask questions using RAG (Retrieval-Augmented Generation)
- 📌 Answers with clickable source citations
- ⚡ Streaming responses
- 🔐 User accounts with private documents

---

## ⚙️ How it works

1. You upload a document
2. It's split into chunks and turned into embeddings
3. The embeddings are stored in PostgreSQL with pgvector
4. When you ask a question, the most relevant chunks are found
5. The LLM answers using only those chunks, with citations

---

## 🧰 Tech Stack

- **Frontend:** React, TypeScript
- **Backend:** Node.js, NestJS
- **Database:** PostgreSQL + pgvector
- **Cache / Queue:** Redis
- **AI:** LLM and embedding APIs
- **Infrastructure:** Docker, AWS

---

## 🗺️ Roadmap

- [ ] Project setup and Docker
- [ ] Document upload and storage
- [ ] Text extraction and chunking
- [ ] Embeddings and semantic search
- [ ] RAG answers with citations
- [ ] Research Mode and source comparison
- [ ] Deployment on AWS

---

## 📄 License

MIT

---

Built by **Sushant Mangore** · Pune, India
