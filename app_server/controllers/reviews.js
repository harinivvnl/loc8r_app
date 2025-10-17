// app_server/controllers/reviews.js
const axios = require('axios');
const apiOptions = { server: 'http://localhost:3000' };

/* ----------------- Helpers ----------------- */
const renderError = (res, status, message) => {
  res.render('generic-text', {
    title: 'Error',
    content: `${status}: ${message}`
  });
};

/* ----------------- Create Review ----------------- */
const addReviewForm = (req, res) => {
  res.render('review-form', {
    title: 'Add Review',
    locationid: req.params.locationid,
    review: {} // empty for new
  });
};

const doAddReview = async (req, res) => {
  try {
    await axios.post(
      `${apiOptions.server}/api/locations/${req.params.locationid}/reviews`,
      req.body
    );
    res.redirect(`/location/${req.params.locationid}`);
  } catch (err) {
    renderError(res, 400, 'Error adding review');
  }
};

/* ----------------- Read + Update Review ----------------- */
const editReviewForm = async (req, res) => {
  try {
    const response = await axios.get(
      `${apiOptions.server}/api/locations/${req.params.locationid}/reviews/${req.params.reviewid}`
    );
    res.render('review-form', {
      title: 'Edit Review',
      locationid: req.params.locationid,
      review: response.data
    });
  } catch (err) {
    renderError(res, 404, 'Review not found');
  }
};

const doEditReview = async (req, res) => {
  try {
    await axios.put(
      `${apiOptions.server}/api/locations/${req.params.locationid}/reviews/${req.params.reviewid}`,
      req.body
    );
    res.redirect(`/location/${req.params.locationid}`);
  } catch (err) {
    renderError(res, 400, 'Error updating review');
  }
};

/* ----------------- Delete Review ----------------- */
const doDeleteReview = async (req, res) => {
  try {
    await axios.delete(
      `${apiOptions.server}/api/locations/${req.params.locationid}/reviews/${req.params.reviewid}`
    );
    res.redirect(`/location/${req.params.locationid}`);
  } catch (err) {
    renderError(res, 400, 'Error deleting review');
  }
};

/* ----------------- Exports ----------------- */
module.exports = {
  addReviewForm,
  doAddReview,
  editReviewForm,
  doEditReview,
  doDeleteReview
};
