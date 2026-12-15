/**
 * @file     index.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     December 15 2026
 * @brief    Home page Router + Posts
 */

var express = require('express');// Import the Express framework
var router = express.Router();// Create a new router object to handle routes
const connection = require('../config/sql');// Import the SQL connection configuration



router.get('/', function (req, res, next) {

  req.session.user = {//log out user by resetting session variables
    ID: 0,
    login: '',
    accessLevel: 0
  };
  res.locals.currentUser = req.session.user;// Update the currentUser variable in res.locals to reflect the logged-out state
  res.locals.accessLevel = 0;

  res.render('pages/index', {
    title: 'Login',
    accessLevel: 0,
    error: null // Pass null for the error variable when rendering the index page
  });

});

// Process login
router.post('/login', function (req, res) {

  const login = req.body.login;
  const password = req.body.password;

  const sql = 'SELECT id, login, password, greeting, access_level FROM users WHERE login = ?';

  connection.query(sql, [login], function (err, rows) {

    if (err) {
      console.error(err);
      return res.status(500).send('Database error');
    }

    if (!rows.length || rows[0].password !== password) {
      return res.status(401).render('pages/index', {
        title: 'Login',
        accessLevel: 0,
        error: 'Invalid login or password'
      });
    }

    if (rows[0].password !== password) {
      return res.render('pages/index', {
        title: 'Login',
        error: 'Invalid login or password'
      });
    }

    // Store the user information in the session
    req.session.user = {
      ID: rows[0].id,
      login: rows[0].login,
      accessLevel: rows[0].access_level,
      greeting: rows[0].greeting
    };
    res.redirect('/greeting');
  });
});


module.exports = router;// Export the router object to be used in other parts of the application
