const express = require('express');
const { body, validationResult } = require('express-validator');
const Password = require('../models/Password');
const auth = require('../middleware/auth');
const { encrypt, decrypt } = require('../utils/encryption');

const router = express.Router();

// All routes require authentication
router.use(auth);

// Get all passwords for logged-in user
router.get('/', async (req, res) => {
  try {
    const passwords = await Password.find({ userId: req.userId });
    
    const decryptedPasswords = passwords.map(p => ({
      _id: p._id,
      website: p.website,
      username: p.username,
      password: decrypt(p.encryptedPassword),
      createdAt: p.createdAt,
      updatedAt: p.updatedAt
    }));

    res.json(decryptedPasswords);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add new password
router.post('/', [
  body('website').notEmpty().withMessage('Website is required'),
  body('username').notEmpty().withMessage('Username is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { website, username, password } = req.body;

    const encryptedPassword = encrypt(password);

    const newPassword = new Password({
      userId: req.userId,
      website,
      username,
      encryptedPassword
    });

    await newPassword.save();

    res.status(201).json({
      _id: newPassword._id,
      website: newPassword.website,
      username: newPassword.username,
      password: password,
      createdAt: newPassword.createdAt
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update password
router.put('/:id', [
  body('website').notEmpty(),
  body('username').notEmpty(),
  body('password').notEmpty()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { website, username, password } = req.body;

    const passwordEntry = await Password.findOne({ _id: req.params.id, userId: req.userId });
    
    if (!passwordEntry) {
      return res.status(404).json({ message: 'Password not found' });
    }

    passwordEntry.website = website;
    passwordEntry.username = username;
    passwordEntry.encryptedPassword = encrypt(password);

    await passwordEntry.save();

    res.json({
      _id: passwordEntry._id,
      website: passwordEntry.website,
      username: passwordEntry.username,
      password: password,
      updatedAt: passwordEntry.updatedAt
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete password
router.delete('/:id', async (req, res) => {
  try {
    const passwordEntry = await Password.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    
    if (!passwordEntry) {
      return res.status(404).json({ message: 'Password not found' });
    }

    res.json({ message: 'Password deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
