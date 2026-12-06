/**
 * @file     greeting.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     October 30 2026
 * @brief    Greeting Page Router
 */

var express = require('express');// Import the Express framework
var router = express.Router();// Create a new router object to handle routes

router.get('/greeting', function (req, res) {

  // Check if logged in
  if (!req.session.user || req.session.user.ID === 0) {
    return res.render('pages/index',
      {
        title: 'Login',
        error: 'Please Log In'
      }
    )
  }

  res.render('pages/greeting', {
    title: 'Greeting',
    id: req.session.user.ID,
    login: req.session.user.login,
    accessLevel: req.session.user.accessLevel,
    greeting: req.session.user.greeting
  });
});

router.post('/logout', function (req, res) {
  res.redirect('/');
});

module.exports = router;// Export the router object to be used in other parts of the application
