/**
 * @file     camera.js
 * @author   Noah Hong Mayers | 202430525@edu.clg.qc.ca
 * @version  1.0
 * @date     October 30 2026
 * @brief    Camera Router
 */
var express = require('express');
var router = express.Router();

router.get('/camera', function (req, res) {
    const user = req.session?.user;

    if (!user || Number(user.ID) === 0) {
        return res.redirect('/');
    }

    if (Number(user.accessLevel) < 1) {
        return res.status(403).send('Access denied');
    }

    res.render('pages/camera', { title: 'Camera' });
});

module.exports = router;
