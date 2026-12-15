/**
 * @file     editPassword.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     December 15 2026
 * @brief    Edit Password Router
 */

var express = require('express');// Import the Express framework
var router = express.Router();// Create a new router object to handle routes
const connection = require('../config/sql');

router.get('/editPassword', function (req, res, next) {//route for edit password page

    res.render('pages/editPassword', {
        title: 'Edit Password',
        adminMode: false
    });
});

router.get('/adminEdit/:id/editPassword', function (req, res, next) {//route for admin edit password page

    if (!req.session?.user?.ID ||
        Number(req.session.user.accessLevel) != 3) {
        return res.status(403).send('Access denied');
    }
    const userId = req.params.id;

    res.render('pages/editPassword', {
        title: 'Reset Password',
        adminMode: true,
        userId: userId,
    });
});


router.post('/editPassword', function (req, res) {

    const newPassword = req.body.newpassword;
    const oldPassword = req.body.oldpassword;
    const userId = req.session.user.ID;

    const sql = 'SELECT password FROM users WHERE id = ?';

    connection.query(sql, [userId], function (err, rows) {

        if (err) {
            console.log(err);
            return res.status(500).send('Database error');
        }

        if (oldPassword !== rows[0].password) {
            return res.render('pages/editPassword', {
                title: 'Edit Password',
                adminMode: false,
                error: 'Old password is incorrect'
            });
        }
        else {
            const newsql = 'UPDATE users SET password = ? WHERE id = ?';

            connection.query(newsql, [newPassword, userId], function (err, result) {

                if (err) {
                    console.log(err);
                    return res.status(500).send('Database error');
                }
                res.redirect('/greeting');
            });
        }
    });
});

router.post('/adminEdit/:id/editPassword', function (req, res) {

    const newPassword = req.body.newpassword;
    const userId = req.params.id;

    const sql = 'SELECT password FROM users WHERE id = ?';

    connection.query(sql, [userId], function (err, rows) {

        if (err) {
            console.log(err);
            return res.status(500).send('Database error');
        }
        else {
            const newsql = 'UPDATE users SET password = ? WHERE id = ?';

            connection.query(newsql, [newPassword, userId], function (err, result) {

                if (err) {
                    console.log(err);
                    return res.status(500).send('Database error');
                }
                res.redirect('/adminEdit');
            });
        }
    });
});
module.exports = router;// Export the router object to be used in other parts of the application
