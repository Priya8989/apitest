const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB, initDatabase } = require('./config/database');

const app = express();

// Connect to database and initialize tables
const startServer = async () => {
  await connectDB();
  await initDatabase();
};

startServer();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from views directory
app.use(express.static('views'));

// Routes
app.use('/api/auth', require('./routes/auth'));

// Health check route
app.get('/', (req, res) => {
  res.json({ message: 'Auth API is running!' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!', error: err.message });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
