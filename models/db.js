// models/db.js
const mongoose = require('mongoose');


const dbURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/loc8r';


mongoose.set('strictQuery', true);
mongoose.connect(dbURI);


mongoose.connection.on('connected', () => {
  console.log(`Mongoose connected to ${dbURI}`);
});
mongoose.connection.on('error', err => {
  console.log(' Mongoose connection error:', err);
});
mongoose.connection.on('disconnected', () => {
  console.log('Mongoose disconnected');
});


// Graceful shutdown helpers (nodemon, Ctrl+C, platform stop)
const gracefulShutdown = async (msg, code = 0) => {
  try {
    await mongoose.connection.close();
    console.log(` Mongoose disconnected through ${msg}`);
  } catch (e) {
    console.error('Error during Mongoose shutdown:', e);
  } finally {
    process.exit(code);
  }
};


// For nodemon restarts
process.once('SIGUSR2', async () => {
  await mongoose.connection.close();
  console.log(' Mongoose disconnected through nodemon restart');
  process.kill(process.pid, 'SIGUSR2');
});


// For app termination
process.on('SIGINT', () => gracefulShutdown('app termination', 0));


// For Heroku/Render/etc
process.on('SIGTERM', () => gracefulShutdown('platform shutdown', 0));


// Load models exactly once
require('./location');
