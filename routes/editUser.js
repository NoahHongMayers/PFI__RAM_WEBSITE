/**
 * @file     editUser.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     December 15 2026
 * @brief    Edit User Router + Posts
 */

var express = require('express');
var router = express.Router();
const connection = require('../config/sql');

router.get('/editUser', function (req, res,) {

    res.render('pages/editUser', {
        title: 'Edit Username',
        userId: req.session.user.ID,
        login: req.session.user.login,
        adminMode: false
    });
});


router.get('/adminEdit/:id/editUser', function (req, res) {
    const admin = req.session.user;
    if (!admin || Number(admin.accessLevel) !== 3) {
        return res.status(403).send('Access denied');
    }

    const sql = 'SELECT id, login FROM users WHERE id = ?';

    connection.query(sql, [req.params.id], function (err, rows) {
        if (err) return res.status(500).send('Database error');
        if (!rows.length) return res.status(404).send('User not found');

        res.render('pages/editUser', {
            title: 'Edit Username',
            userId: rows[0].id,
            login: rows[0].login,
            adminMode: true
        });
    });
});


router.post('/editUser', function (req, res) {
    const user = req.session.user;
    if (!user || !Number(user.ID)) return res.redirect('/');

    const newUser = req.body.newUser;
    if (typeof newUser !== 'string' || !newUser.trim()) {
        return res.status(400).send('Enter a username');
    }

    const login = newUser.trim();
    const sql = 'UPDATE users SET login = ? WHERE id = ?';

    connection.query(sql, [login, user.ID], function (err) {

        if (err) return res.status(500).send('Database error');

        req.session.user.login = login;
        res.redirect('/greeting');
    });
});

router.post('/adminEdit/:id/editUser', function (req, res) {
    const admin = req.session.user;
    if (!admin || Number(admin.accessLevel) !== 3) {
        return res.status(403).send('Access denied');
    }

    const newUser = req.body.newUser;
    if (typeof newUser !== 'string' || !newUser.trim()) {
        return res.status(400).send('Enter a username');
    }

    const sql = 'UPDATE users SET login = ? WHERE id = ?';

    connection.query(sql, [newUser.trim(), req.params.id], function (err) {
        if (err && err.code === 'ER_DUP_ENTRY') {
            return res.status(409).send('That username is already taken');
        }
        if (err) return res.status(500).send('Database error');

        res.redirect('/adminEdit');
    });
});

module.exports = router;