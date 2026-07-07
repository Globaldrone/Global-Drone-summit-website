const express = require('express');
const { body, validationResult } = require('express-validator');

const router = express.Router();

// In-memory store placeholder — swap for a real database in production
const registrations = [];

router.post(
  '/',
  [
    body('fullName').trim().notEmpty().withMessage('Full name is required').isLength({ max: 120 }),
    body('email').trim().isEmail().withMessage('A valid email is required').normalizeEmail(),
    body('organization').trim().notEmpty().withMessage('Organization is required').isLength({ max: 150 }),
    body('country').trim().notEmpty().withMessage('Country is required').isLength({ max: 80 }),
    body('type')
      .trim()
      .isIn(['delegate', 'exhibitor', 'speaker', 'sponsor', 'volunteer', 'media'])
      .withMessage('Invalid registration type'),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { fullName, email, organization, country, type } = req.body;
    const registration = {
      id: registrations.length + 1,
      fullName,
      email,
      organization,
      country,
      type,
      createdAt: new Date().toISOString(),
    };

    registrations.push(registration);

    return res.status(201).json({
      message: 'Registration received. Mission confirmation incoming.',
      registration,
    });
  }
);

module.exports = router;
