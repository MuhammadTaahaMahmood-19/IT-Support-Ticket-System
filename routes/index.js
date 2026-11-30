const express = require('express');
const router = express.Router();

// Display the home page
router.get('/', (req, res) => {
    res.render('index', {
        title: 'Home'
    });
});

module.exports = router;