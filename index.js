require('dotenv').config(); // Load environment variables from .env
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const { authRouter } = require('./src/routes/auth.routes');

const app = express();

const PORT = process.env.PORT || 3000;

// --- MIDDLEWARE ---
app.use(helmet());                // Security
app.use(cors());                  // Enable CORS
app.use(morgan('dev'));           // Log requests
app.use(express.json());          // Parse JSON bodies (built into Express)
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded data

// --- ROUTES ---
app.use('/api/v1/auth', authRouter);

// --- START SERVER ---
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

module.exports = { app };