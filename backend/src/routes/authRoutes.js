const express = require('express');
const passport = require('passport');
const router = express.Router();
const { getMe, logout } = require('../controllers/authController');

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', {
    failureRedirect: `${process.env.CLIENT_URL}/login?error=unauthorized`
  }),
  (req, res) => res.redirect(`${process.env.CLIENT_URL}/dashboard`)
);

router.get('/me', getMe);
router.get('/logout', logout);

module.exports = router;
