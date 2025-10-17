// app_server/routes/index.js
const express = require('express');
const router = express.Router();

// Controllers (browser layer)
const ctrlLocations = require('../controllers/locations');
const ctrlOthers = require('../controllers/others');
const ctrlReviews = require('../controllers/reviews');
const ctrlMain = require('../controllers/main');

/* ----------------- Location Pages ----------------- */

// Home page (list of locations)
router.get('/', ctrlLocations.homelist);

// Location info page (read one)
router.get('/location/:locationid', ctrlLocations.locationInfo);

// Add new location form
router.get('/location/add', ctrlLocations.addLocationForm);
router.post('/location/add', ctrlLocations.doAddLocation);

// Edit location form
router.get('/location/:locationid/edit', ctrlLocations.editLocationForm);
router.post('/location/:locationid/edit', ctrlLocations.doEditLocation);

// Delete location
router.post('/location/:locationid/delete', ctrlLocations.doDeleteLocation);

/* ----------------- Review Pages ----------------- */

// Add review form
router.get('/location/:locationid/review/add', ctrlReviews.addReviewForm);
router.post('/location/:locationid/review/add', ctrlReviews.doAddReview);

// Edit review form
router.get('/location/:locationid/review/:reviewid/edit', ctrlReviews.editReviewForm);
router.post('/location/:locationid/review/:reviewid/edit', ctrlReviews.doEditReview);

// Delete review
router.post('/location/:locationid/review/:reviewid/delete', ctrlReviews.doDeleteReview);

/* ----------------- Other Pages ----------------- */

// About page
router.get('/about', ctrlOthers.about);

/* ----------------- Auth Pages ----------------- */
// Sign In
router.get('/signin', ctrlMain.signin);
router.post('/signin', ctrlMain.doSignin);

// Register
router.get('/register', ctrlMain.register);
router.post('/register', ctrlMain.doRegister);

module.exports = router;
