const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// Mock user database (in production, use MongoDB)
let users = [];

// Register user
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, nativeLanguage, targetLanguage } = req.body;

    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new user
    const newUser = {
      id: uuidv4(),
      username,
      email,
      password: hashedPassword,
      nativeLanguage,
      targetLanguage,
      proficiencyLevel: 'beginner',
      progress: {
        totalConversations: 0,
        totalMessages: 0,
        pronunciationScore: 0,
        grammarScore: 0,
        vocabularyScore: 0,
        achievements: []
      },
      createdAt: new Date()
    };

    users.push(newUser);

    // Generate JWT token
    const token = jwt.sign(
      { userId: newUser.id, email: newUser.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        nativeLanguage: newUser.nativeLanguage,
        targetLanguage: newUser.targetLanguage,
        proficiencyLevel: newUser.proficiencyLevel,
        progress: newUser.progress
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        nativeLanguage: user.nativeLanguage,
        targetLanguage: user.targetLanguage,
        proficiencyLevel: user.proficiencyLevel,
        progress: user.progress
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user profile
router.get('/profile', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const user = users.find(u => u.id === decoded.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        nativeLanguage: user.nativeLanguage,
        targetLanguage: user.targetLanguage,
        proficiencyLevel: user.proficiencyLevel,
        progress: user.progress
      }
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Update user profile
router.put('/profile', (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    const userIndex = users.findIndex(u => u.id === decoded.userId);

    if (userIndex === -1) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { targetLanguage, proficiencyLevel } = req.body;
    
    if (targetLanguage) users[userIndex].targetLanguage = targetLanguage;
    if (proficiencyLevel) users[userIndex].proficiencyLevel = proficiencyLevel;

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: users[userIndex].id,
        username: users[userIndex].username,
        email: users[userIndex].email,
        nativeLanguage: users[userIndex].nativeLanguage,
        targetLanguage: users[userIndex].targetLanguage,
        proficiencyLevel: users[userIndex].proficiencyLevel,
        progress: users[userIndex].progress
      }
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(401).json({ message: 'Invalid token' });
  }
});

module.exports = router;
