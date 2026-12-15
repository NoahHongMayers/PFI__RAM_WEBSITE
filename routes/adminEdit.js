/**
 * @file     adminEdit.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     December 15 2026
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

    const sql = 'SELECT id, login, password, access_level, greeting FROM users';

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


module.exports = router;