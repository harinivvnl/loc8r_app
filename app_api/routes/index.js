// app_api/routes/index.js
const express = require('express');
const router = express.Router();

// Controllers
const ctrlLocations = require('../controllers/locations');

/* ----------------- Location Routes ----------------- */

// GET all locations
router.get('/locations', ctrlLocations.locationsList);

// POST new location
router.post('/locations', ctrlLocations.locationsCreate);

// GET one location
router.get('/locations/:locationid', ctrlLocations.locationsReadOne);

// PUT update location
router.put('/locations/:locationid', ctrlLocations.locationsUpdateOne);

// DELETE location
router.delete('/locations/:locationid', ctrlLocations.locationsDeleteOne);

/* ----------------- Review Routes ----------------- */

// POST new review for a location
router.post('/locations/:locationid/reviews', ctrlLocations.reviewsCreate);

// GET a single review
router.get('/locations/:locationid/reviews/:reviewid', ctrlLocations.reviewsReadOne);

// PUT update review
router.put('/locations/:locationid/reviews/:reviewid', ctrlLocations.reviewsUpdateOne);

// DELETE review
router.delete('/locations/:locationid/reviews/:reviewid', ctrlLocations.reviewsDeleteOne);

module.exports = router;





