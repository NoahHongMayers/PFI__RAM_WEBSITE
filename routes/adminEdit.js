/**
 * @file     adminEdit.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     October 30 2026
 * @brief    Admin Edit Router
 */

var express = require('express');
var router = express.Router();

const connection = require('../config/sql');

router.get('/adminEdit', function (req, res) {


    console.log("Session:", req.session);
    console.log("User ID:", req.session?.user?.ID);
    console.log("Access Level:", req.session?.user?.accessLevel);

    if (!req.session?.user?.ID ||
        Number(req.session.user.accessLevel) != 3) {
        return res.status(403).send('Access denied');
    }

    const sql = 'SELECT id, login, access_level, greeting FROM users';

    connection.query(sql, function (err, rows) {

        if (err) {
            console.log(err);
            return res.status(500).send('Database error');
        }

        res.render('pages/adminEdit', {
            title: 'User Management',
            users: rows
        });
    });
});

router.get('/adminEdit/:id/editGreeting', function (req, res) {

    if (!req.session?.user?.ID ||
        Number(req.session.user.accessLevel) != 3) {
        return res.status(403).send('Access denied');
    }

    const userId = req.params.id;

    res.render('pages/editGreeting', {
        title: 'Edit Greeting',
        userId: userId
    });
});



router.get('/adminEdit/:id/editPassword', function (req, res) {

    if (!req.session?.user?.ID ||
        Number(req.session.user.accessLevel) != 3) {
        return res.status(403).send('Access denied');
    }

    const userId = req.params.id;

    res.render('pages/editPassword', {
        title: 'Reset Password',
        userId: userId
    });

});


module.exports = router;