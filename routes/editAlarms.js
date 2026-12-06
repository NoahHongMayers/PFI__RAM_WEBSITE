/**
 * @file     editAlarms.js
 * @brief    Manage Alarms page router
 */

var express = require('express');
var router = express.Router();

router.get('/editAlarms', function (req, res) {
    const user = req.session?.user;

    if (!user || Number(user.ID) === 0) {
        return res.redirect('/');
    }

    if (Number(user.accessLevel) < 2) {
        return res.status(403).send('Access denied');
    }

    res.render('pages/editAlarms', { title: 'Manage Alarms' });
});

module.exports = router;
