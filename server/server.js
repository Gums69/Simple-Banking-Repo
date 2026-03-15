require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/banking_system')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error('MongoDB Connection Error:', err));

// Routes (Placeholder)
app.get('/', (req, res) => {
    res.send('Banking System API Running');
});

// Import Routes
const authRoutes = require('./routes/auth');
const bankingRoutes = require('./routes/banking');


app.use('/api/chat', require('./routes/chat'));

app.use('/api/auth', authRoutes);
app.use('/api/banking', bankingRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
