const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Parse JSON request bodies
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('successfully connected to MongoDB');
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err.message);
        process.exit(1);
    });

// Route
const taskRouter = require('./routes/TaskRoute');
app.use('/api/tasks', taskRouter);

// Home / API status route
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Task REST API is running'
    });
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
    console.error('Unexpected error:', err.message);

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        return res.status(400).json({
            error: 'Validation failed',
            message: err.message
        });
    }

    // Invalid MongoDB ObjectId
    if (err.name === 'CastError') {
        return res.status(400).json({
            error: 'Invalid ID',
            message: 'The provided task ID is invalid'
        });
    }

    // Unexpected server/database error
    res.status(500).json({
        error: 'Internal Server Error'
    });
});

// Start Server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`server running on http://localhost:${PORT}`);
});