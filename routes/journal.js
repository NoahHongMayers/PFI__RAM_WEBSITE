/**
 * @file     journal.js
 * @brief    Journal page router
 */

var express = require('express');
var router = express.Router();

router.get('/journal', function (req, res) {
    const user = req.session?.user;

    if (!user || Number(user.ID) === 0) {
        return res.redirect('/');
    }

    if (Number(user.accessLevel) < 3) {
        return res.status(403).send('Access denied');
    }

    res.render('pages/journal', { title: 'Journal' });
});

module.exports = router;
