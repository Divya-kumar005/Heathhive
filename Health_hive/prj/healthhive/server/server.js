// server/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors'); // Make sure cors is imported
const cookieParser = require('cookie-parser');
const connectDB = require('./controllers/config/db');
const reminderJob = require('./jobs/reminderJob');
const { protect } = require('./middleware/authMiddleware');

const app = express();
connectDB();

// --- THE FIX IS HERE ---
// Configure CORS to allow requests from your React app's origin
// and to allow credentials (cookies) to be sent.
app.use(cors({
    origin: 'http://localhost:3000', // The origin of your client app
    credentials: true,               // This is the crucial part
}));

// Other Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/prescriptions', protect, require('./routes/prescriptionRoutes'));
app.use('/api/notifications', protect, require('./routes/notificationRoutes'));

// Start Cron Job
reminderJob.start();

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));