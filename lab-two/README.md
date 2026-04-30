# ChatGPT MERN Clone

Simple ChatGPT-style app built with Express, MongoDB, React, and the OpenAI Chat Completions API.

## Features

- Chat UI with a history sidebar
- Full conversation history stored in MongoDB
- Replies continue the same thread
- Select, open, and delete past conversations
- Basic REST API that you can test locally with Postman

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env` and add your OpenAI API key plus MongoDB URI.
3. Start MongoDB locally.
4. Run the full stack in development:

```bash
npm run dev
```

The React app runs on `http://localhost:5173` and the API runs on `http://localhost:5000`.

## API Endpoints

- `GET /api/health`
- `GET /api/conversations`
- `POST /api/conversations`
- `GET /api/conversations/:id`
- `POST /api/conversations/:id/messages`
- `DELETE /api/conversations/:id`

## Postman Example

Create a conversation:

```json
{
  "title": "New chat"
}
```

Send a message:

```json
{
  "message": "Explain MERN stack in simple words"
}
```

## Notes

- The backend uses the OpenAI Chat Completions API directly with `fetch`.
- Chat history is stored in MongoDB via Mongoose.
- The React app is intentionally small so it is easy to extend.
