/**
 * @file     mixer.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     December 15 2026
 * @brief    Mixer Router
 */

var express = require('express');
var router = express.Router();

router.get('/mixer', function (req, res) {
    const user = req.session?.user;

    if (!user || Number(user.ID) === 0) {
        return res.redirect('/');
    }

    if (Number(user.accessLevel) < 1) {
        return res.status(403).send('Access denied');
    }

    res.render('pages/mixer', { title: 'Mixer' });
});

module.exports = router;
