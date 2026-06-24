const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth',        require('./routes/authRoutes'));
app.use('/api/competitions', require('./routes/competitionRoutes'));
app.use('/api/registrations', require('./routes/registrationRoutes'));
app.use('/api/winners',     require('./routes/winnerRoutes'));
app.use('/api/certificates', require('./routes/certificateRoutes'));
app.use('/api/history',     require('./routes/historyRoutes'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Campus Competition Management System API is running!' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
