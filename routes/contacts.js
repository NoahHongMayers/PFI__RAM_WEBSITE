/**
 * @file     contacts.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     15 Dec 2026
 * @brief    contacts Router
 */
var express = require('express');// Import the Express framework
var router = express.Router();// Create a new router object to handle routes


router.get('/contacts', function (req, res, next) {
    res.render('pages/contacts', { title: 'Contacts' });
});

module.exports = router;// Export the router object to be used in other parts of the application
