const express = require('express');
const { body, validationResult } = require('express-validator');

const router = express.Router();

const subscribers = new Set();

router.post(
  '/',
  [body('email').trim().isEmail().withMessage('A valid email is required').normalizeEmail()],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email } = req.body;

    if (subscribers.has(email)) {
      return res.status(200).json({ message: 'Already subscribed.' });
    }

    subscribers.add(email);
    return res.status(201).json({ message: 'Subscribed to mission updates.' });
  }
);

module.exports = router;
