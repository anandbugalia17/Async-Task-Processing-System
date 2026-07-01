# Syringe Intern Backend

A Node.js + Express backend for async task processing using QStash and MongoDB Atlas.

## Tech Stack

- Node.js + Express
- MongoDB Atlas + Mongoose
- Upstash QStash (message queue)

## Prerequisites

- Node.js v18+
- MongoDB Atlas account
- Upstash account (QStash)

## Environment Variables

Create a `.env` file in the root with these values:
PORT=5000
MONGODB_URI=your_mongodb_connection_string
QSTASH_URL=http://127.0.0.1:8080
QSTASH_TOKEN=your_qstash_token
QSTASH_CURRENT_SIGNING_KEY=your_current_signing_key
QSTASH_NEXT_SIGNING_KEY=your_next_signing_key
WEBHOOK_URL=http://127.0.0.1:5000
## Setup & Run

1. Clone the repository
\`\`\`
git clone <your-repo-url>
cd syringe-intern-backend
\`\`\`

2. Install dependencies
\`\`\`
npm install
\`\`\`

3. Start QStash local dev server (Terminal 1)
\`\`\`
npx @upstash/qstash-cli@latest dev
\`\`\`

4. Start Express server (Terminal 2)
\`\`\`
node server.js
\`\`\`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/jobs/start | Create and queue a new job |
| GET | /api/jobs/:jobId | Get current job status |
| POST | /api/jobs/webhook | QStash webhook handler |

## Job Lifecycle
Pending → Processing → Completed
→ Failed
## Author

**Anand Bugalia**<br>
IIT Kanpur