# Async-Task-Processing System

Node.js + Express backend for async background task processing. 
Modeled after syringe.ai's production architecture using 
QStash for message queuing and MongoDB Atlas for job persistence.

## Architecture Overview
Frontend → POST /api/jobs/start
→ Backend creates job in MongoDB (Pending)
→ Backend publishes message to QStash
→ QStash calls POST /api/jobs/webhook
→ Backend processes job (Processing → Completed)
→ Frontend polls GET /api/jobs/:jobId every 2s
## Tech Stack

- Node.js + Express
- MongoDB Atlas + Mongoose
- Upstash QStash (message queue)
- uuid (unique job ID generation)

## Prerequisites

- Node.js v18+
- MongoDB Atlas free tier account
- Upstash account with QStash enabled

## Environment Variables

Create a `.env` file in the root directory:
PORT=5000
MONGODB_URI=mongodb://your_user:your_password@your_hosts/syringe_db?ssl=true&replicaSet=your_replica&authSource=admin&appName=your_app
QSTASH_URL=http://127.0.0.1:8080
QSTASH_TOKEN=your_qstash_token
QSTASH_CURRENT_SIGNING_KEY=your_current_signing_key
QSTASH_NEXT_SIGNING_KEY=your_next_signing_key
WEBHOOK_URL=http://127.0.0.1:5000
### How to get these values:

**MONGODB_URI:** Go to MongoDB Atlas → Connect → Drivers → 
copy the standard connection string (not SRV)

**QStash values:** Run `npx @upstash/qstash-cli@latest dev` 
— it prints all 4 QStash values automatically

## Installation & Setup

### Step 1: Clone the repository
git clone https://github.com/anandbugalia17/syringe-intern-backend.git
cd syringe-intern-backend
### Step 2: Install dependencies
npm install
### Step 3: Create your .env file
Copy the environment variables above and fill in your actual values.

### Step 4: Start QStash local dev server (Terminal 1)
npx @upstash/qstash-cli@latest dev
Keep this terminal running. It simulates QStash locally so 
webhooks work without needing ngrok.

### Step 5: Start Express server (Terminal 2)
node server.js  <br>
You should see:
Server running on port 5000<br>
MongoDB connected successfully
## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/jobs/start | Create and queue a new job |
| GET | /api/jobs/:jobId | Poll current job status |
| POST | /api/jobs/webhook | QStash webhook handler |

## Job Lifecycle
Pending → Processing → Completed
→ Failed
## Database Schema

```javascript
{
  jobId: String,          // unique job identifier (uuid)
  qstashMessageId: String, // QStash message tracking reference
  status: String,          // Pending | Processing | Completed | Failed
  createdAt: Date,         // when job was created
  updatedAt: Date,         // last status change timestamp
  completedAt: Date        // when job finished (null if pending)
}
```

## Testing with Thunder Client

1. Install Thunder Client extension in VS Code
2. POST `http://localhost:5000/api/jobs/start` → get jobId
3. GET `http://localhost:5000/api/jobs/{jobId}` → check status
## Author

**Anand Bugalia**  <br>
IIT Kanpur  
