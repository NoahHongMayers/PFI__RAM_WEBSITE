/**
 * @file     states.js
 * @brief    States page router
 */

var express = require('express');
var router = express.Router();

router.get('/states', function (req, res) {
    const user = req.session?.user;

    if (!user || Number(user.ID) === 0) {
        return res.redirect('/');
    }

    if (Number(user.accessLevel) < 0) {
        return res.status(403).send('Access denied');
    }

    res.render('pages/states', { title: 'States' });
    
});

module.exports = router;
