const express = require('express');
const router = express.Router();
const { startJob, getJobStatus, webhookHandler } = require('../controllers/jobController');

router.post('/webhook', webhookHandler);
router.post('/start', startJob);
router.get('/:jobId', getJobStatus);

module.exports = router;