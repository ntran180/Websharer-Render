import express from 'express';
var router = express.Router();

router.get('/urls/preview', (req, res) => {
    res.send('Working!');
});

export default router;