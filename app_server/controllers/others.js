
/* GET About page */
const about = (req, res) => {
  res.render('generic-text', { title: 'About', content: 'Loc8r helps you find places to work with WiFi near you.' });
};

module.exports = { about };
