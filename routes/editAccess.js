/**
 * @file     editAccess.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     15 Dec 2026
 * @brief    editAccess router + post routes
 */

var express = require('express');
var router = express.Router();
const connection = require('../config/sql');

router.get('/adminEdit/:id/editAccess', function (req, res) {
    const admin = req.session.user;
    if (!admin || Number(admin.accessLevel) !== 3) {
        return res.status(403).send('Access denied');
    }

    const userId = Number(req.params.id);
    if (!Number.isSafeInteger(userId) || userId < 1) {
        return res.status(400).send('Invalid user ID');
    }

    const sql = 'SELECT login, access_level FROM users WHERE id = ?';

    connection.query(sql, [userId], function (err, rows) {
        if (err) return res.status(500).send('Database error');
        if (!rows.length) return res.status(404).send('User not found');

        res.render('pages/editAccess', {
            title: 'Edit Access',
            userId: userId,
            login: rows[0].login,
            targetAccessLevel: Number(rows[0].access_level)
        });
    });
});

router.post('/adminEdit/:id/editAccess', function (req, res) {
    const admin = req.session.user;
    if (!admin || Number(admin.accessLevel) !== 3) {
        return res.status(403).send('Access denied');
    }

    const userId = Number(req.params.id);
    const newAccessLevel = req.body.newAccess;

    if (!Number.isSafeInteger(userId) || userId < 1) {
        return res.status(400).send('Invalid user ID');
    }

    if (!['0', '1', '2', '3'].includes(newAccessLevel)) {
        return res.status(400).send('Invalid access level');
    }

    const sql = 'UPDATE users SET access_level = ? WHERE id = ?';

    connection.query(sql, [Number(newAccessLevel), userId], function (err, result) {
        if (err) return res.status(500).send('Database error');
        if (result.affectedRows === 0) return res.status(404).send('User not found');

        res.redirect('/adminEdit');
    });
});

module.exports = router;