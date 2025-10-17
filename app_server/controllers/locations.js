// app_server/controllers/locations.js
const axios = require("axios");
const apiUrl = "http://localhost:3000/api/locations";

/* ========= HOMEPAGE: List all locations ========= */
const homelist = async (req, res) => {
  try {
    const response = await axios.get(apiUrl);
    const locations = response.data;

    res.render("locations-list", {
      title: "Loc8r – Find Places",
      pageHeader: {
        title: "All Locations",
        strapline: "Find places to work with wifi near you."
      },
      locations
    });
  } catch (err) {
    console.error("❌ Error loading locations:", err.message);
    res.render("error", { message: "Error loading locations", error: err });
  }
};

/* ========= LOCATION DETAILS ========= */
const locationInfo = async (req, res) => {
  try {
    const response = await axios.get(`${apiUrl}/${req.params.locationid}`);
    const location = response.data;

    res.render("location-info", {
      title: location.name,
      pageHeader: { title: location.name },
      location
    });
  } catch (err) {
    console.error("❌ Error loading location:", err.message);
    res.render("error", { message: "Location not found", error: err });
  }
};

/* ========= ADD LOCATION ========= */
const addLocationForm = (req, res) => {
  res.render("location-form", {
    title: "Add New Location",
    pageHeader: { title: "Add Location" }
  });
};

const doAddLocation = async (req, res) => {
  try {
    await axios.post(apiUrl, req.body);
    res.redirect("/");
  } catch (err) {
    console.error("❌ Error adding location:", err.message);
    res.render("error", { message: "Error adding location", error: err });
  }
};

/* ========= EDIT LOCATION ========= */
const editLocationForm = async (req, res) => {
  try {
    const response = await axios.get(`${apiUrl}/${req.params.locationid}`);
    res.render("location-form", {
      title: `Edit ${response.data.name}`,
      pageHeader: { title: `Edit ${response.data.name}` },
      location: response.data
    });
  } catch (err) {
    console.error("❌ Error loading location:", err.message);
    res.render("error", { message: "Location not found", error: err });
  }
};

const doEditLocation = async (req, res) => {
  try {
    await axios.put(`${apiUrl}/${req.params.locationid}`, req.body);
    res.redirect(`/location/${req.params.locationid}`);
  } catch (err) {
    console.error("❌ Error updating location:", err.message);
    res.render("error", { message: "Error updating location", error: err });
  }
};

/* ========= DELETE LOCATION ========= */
const doDeleteLocation = async (req, res) => {
  try {
    await axios.delete(`${apiUrl}/${req.params.locationid}`);
    res.redirect("/");
  } catch (err) {
    console.error("❌ Error deleting location:", err.message);
    res.render("error", { message: "Error deleting location", error: err });
  }
};

/* ========= REVIEWS ========= */
const addReviewForm = async (req, res) => {
  try {
    const response = await axios.get(`${apiUrl}/${req.params.locationid}`);
    res.render("location-review-form", {
      title: `Review ${response.data.name}`,
      pageHeader: { title: `Review ${response.data.name}` },
      location: response.data
    });
  } catch (err) {
    console.error("❌ Error loading review form:", err.message);
    res.render("error", { message: "Error loading review form", error: err });
  }
};

const doAddReview = async (req, res) => {
  try {
    await axios.post(`${apiUrl}/${req.params.locationid}/reviews`, {
      author: req.body.name,
      rating: parseInt(req.body.rating, 10),
      reviewText: req.body.review
    });
    res.redirect(`/location/${req.params.locationid}`);
  } catch (err) {
    console.error("❌ Error saving review:", err.message);
    res.render("error", { message: "Error saving review", error: err });
  }
};

/* ========= EXPORTS ========= */
module.exports = {
  homelist,
  locationInfo,
  addLocationForm,
  doAddLocation,
  editLocationForm,
  doEditLocation,
  doDeleteLocation,
  addReviewForm,
  doAddReview
};


