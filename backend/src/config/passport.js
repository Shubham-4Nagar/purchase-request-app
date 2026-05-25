const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const pool = require('./db');
require('dotenv').config();

passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/api/auth/google/callback',
}, async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails[0].value;
    const domain = email.split('@')[1];

    if (domain !== process.env.ALLOWED_DOMAIN) {
      return done(null, false, { message: 'Unauthorized domain' });
    }

    const existing = await pool.query('SELECT * FROM users WHERE google_id = $1', [profile.id]);
    if (existing.rows.length > 0) {
      return done(null, existing.rows[0]);
    }

    const newUser = await pool.query(
      'INSERT INTO users (google_id, name, email, avatar) VALUES ($1, $2, $3, $4) RETURNING *',
      [profile.id, profile.displayName, email, profile.photos[0]?.value]
    );
    return done(null, newUser.rows[0]);
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  try {
    const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
    done(null, result.rows[0]);
  } catch (err) {
    done(err);
  }
});
