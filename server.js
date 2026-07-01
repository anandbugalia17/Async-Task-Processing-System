require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/db');
const jobRoutes = require('./src/routes/jobRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/jobs', jobRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Syringe backend is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});