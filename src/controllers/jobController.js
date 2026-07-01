const { v4: uuidv4 } = require('uuid');
const Job = require('../models/Job');
const { Client } = require('@upstash/qstash');

// Start a new job
const startJob = async (req, res) => {
  try {
    const jobId = uuidv4();

    // Save job to MongoDB with Pending status
    await Job.create({
      jobId,
      status: 'Pending'
    });

    // Publish message to QStash
  const client = new Client({ 
  token: process.env.QSTASH_TOKEN,
  baseUrl: process.env.QSTASH_URL
});
const result = await client.publishJSON({
  url: `${process.env.WEBHOOK_URL}/api/jobs/webhook`,
  body: { jobId }
});

    // Update job with QStash message ID
    await Job.findOneAndUpdate(
      { jobId },
      { qstashMessageId: result.messageId }
    );

    res.status(201).json({ 
      success: true, 
      jobId,
      message: 'Job queued successfully' 
    });

  } catch (error) {
    console.error('startJob error:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get job status (frontend polls this)
const getJobStatus = async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findOne({ jobId });

    if (!job) {
      return res.status(404).json({ success: false, error: 'Job not found' });
    }

    res.json({ 
      success: true,
      jobId: job.jobId,
      status: job.status,
      createdAt: job.createdAt,
      updatedAt: job.updatedAt,
      completedAt: job.completedAt
    });

  } catch (error) {
    console.error('getJobStatus error:', error.message);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Simulate background processing (called by QStash webhook)
const simulateProcessing = async (jobId) => {
  try {
    // Update to Processing
    await Job.findOneAndUpdate(
      { jobId },
      { status: 'Processing', updatedAt: new Date() }
    );

    // Simulate heavy work (5 seconds)
    await new Promise(resolve => setTimeout(resolve, 5000));

    // Update to Completed
    await Job.findOneAndUpdate(
      { jobId },
      { 
        status: 'Completed', 
        updatedAt: new Date(),
        completedAt: new Date()
      }
    );

  } catch (error) {
    // If anything fails, mark as Failed
    await Job.findOneAndUpdate(
      { jobId },
      { status: 'Failed', updatedAt: new Date() }
    );
  }
};

// Webhook handler (QStash calls this)
const webhookHandler = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({ error: 'No jobId in payload' });
    }

    // Respond to QStash immediately (important!)
    res.status(200).json({ success: true, message: 'Webhook received' });

    // Process job in background AFTER responding
    simulateProcessing(jobId);

  } catch (error) {
    console.error('webhookHandler error:', error.message);
    res.status(500).json({ error: error.message });
  }
};

module.exports = { startJob, getJobStatus, webhookHandler };