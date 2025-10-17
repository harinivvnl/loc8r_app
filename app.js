// --- Load environment & connect DB ---
require('dotenv').config();
require('./app_api/models/db');   // must come first to register models

// --- Core modules ---
const express      = require('express');
const path         = require('path');
const cookieParser = require('cookie-parser');
const bodyParser   = require('body-parser');
const logger       = require('morgan');

// --- Routes ---
const apiRoutes = require('./app_api/routes/index');     // API routes
const webRoutes = require('./app_server/routes/index');  // web (Pug) routes

// --- Init app ---
const app = express();

// --- View engine setup ---
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'pug');

// --- Middleware ---
app.use(logger('dev'));
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// --- Routes ---
app.use('/', webRoutes);       // web pages
app.use('/api', apiRoutes);    // API endpoints

// --- 404 handler ---
app.use((req, res, next) => {
  res.status(404);
  res.render('error', {
    message: '❌ Page Not Found',
    status: 404,
    error: {}
  });
});

// --- General error handler ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500);
  res.render('error', {
    message: err.message || '❌ Internal Server Error',
    status: err.status || 500,
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

module.exports = app;
