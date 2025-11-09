const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { createUser, getUserByEmail, getUserByUsername, verifyPassword } = require('../models/userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'wanderlog_secret_key_change_in_production';

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if user already exists
    const existingUser = await getUserByEmail(email) || await getUserByUsername(username);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Create user
    const userId = await createUser(username, email, password);

    // Generate JWT token
    const token = jwt.sign({ userId: userId, username, email }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: { userId: userId, username, email },
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Get user
    const user = await getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.user_id, username: user.username, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        userId: user.user_id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Verify token middleware
const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1] ? authHeader.split(' ')[1] : req.cookies?.token;

    if (!token) {
      return res.status(401).json({ error: 'No token provided. Please login first.' });
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      // Verify that the token has the required fields
      if (!decoded.userId) {
        return res.status(401).json({ error: 'Invalid token format. Please login again.' });
      }
      req.user = decoded;
      next();
    } catch (error) {
      // Don't log every invalid token attempt in production
      if (process.env.NODE_ENV === 'development') {
        console.error('Token verification error:', error.message);
      }
      return res.status(401).json({ 
        error: 'Invalid or expired token. Please login again.',
        code: 'INVALID_TOKEN'
      });
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({ error: 'Authentication error' });
  }
};

module.exports = { router, verifyToken };

