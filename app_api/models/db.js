// app_api/models/db.js
const mongoose = require('mongoose');
require('dotenv').config(); // Load env vars from .env

// --- MongoDB Atlas connection string ---
// Example .env file:
 const dbURI = process.env.MONGO_URI;



if (!dbURI) {
  console.error("❌ ERROR: No MongoDB connection string found in .env file");
  process.exit(1);
}

// --- Connect ---
mongoose.connect(dbURI);

// --- Events ---
mongoose.connection.on('connected', () => {
  console.log(`✅ Mongoose connected to ${dbURI}`);
});

mongoose.connection.on('error', (err) => {
  console.log('❌ Mongoose connection error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️  Mongoose disconnected');
});

// --- Close connection on app termination ---
const gracefulShutdown = async (msg, code = 0) => {
  try {
    await mongoose.connection.close();
    console.log(`🔌 Mongoose disconnected through ${msg}`);
  } catch (e) {
    console.error('Error during Mongoose shutdown:', e);
  } finally {
    process.exit(code);
  }
};

process.once('SIGUSR2', async () => {
  await mongoose.connection.close();
  console.log('🔁 Mongoose disconnected through nodemon restart');
  process.kill(process.pid, 'SIGUSR2');
});

process.on('SIGINT', () => gracefulShutdown('app termination', 0));
process.on('SIGTERM', () => gracefulShutdown('platform shutdown', 0));

// --- Load models ---
require('./location'); // Location model
//require('./user');     // User model (auth)
