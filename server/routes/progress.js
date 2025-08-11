const express = require('express');
const router = express.Router();

// Mock progress database
let userProgress = [];

// Get user progress
router.get('/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const progress = userProgress.find(p => p.userId === userId);
    
    if (!progress) {
      // Create new progress record
      const newProgress = {
        userId,
        totalConversations: 0,
        totalMessages: 0,
        totalPracticeSessions: 0,
        pronunciationScore: 0,
        grammarScore: 0,
        vocabularyScore: 0,
        overallScore: 0,
        streak: 0,
        lastPracticeDate: null,
        achievements: [],
        languages: {},
        weeklyGoals: {
          conversations: 5,
          practiceSessions: 10,
          messages: 50
        },
        weeklyProgress: {
          conversations: 0,
          practiceSessions: 0,
          messages: 0
        }
      };
      
      userProgress.push(newProgress);
      return res.json({ progress: newProgress });
    }
    
    res.json({ progress });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update progress
router.put('/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const { 
      conversationCompleted, 
      messagesSent, 
      practiceSessionCompleted,
      pronunciationScore,
      grammarScore,
      vocabularyScore 
    } = req.body;
    
    let progress = userProgress.find(p => p.userId === userId);
    
    if (!progress) {
      progress = {
        userId,
        totalConversations: 0,
        totalMessages: 0,
        totalPracticeSessions: 0,
        pronunciationScore: 0,
        grammarScore: 0,
        vocabularyScore: 0,
        overallScore: 0,
        streak: 0,
        lastPracticeDate: null,
        achievements: [],
        languages: {},
        weeklyGoals: {
          conversations: 5,
          practiceSessions: 10,
          messages: 50
        },
        weeklyProgress: {
          conversations: 0,
          practiceSessions: 0,
          messages: 0
        }
      };
      userProgress.push(progress);
    }
    
    // Update progress
    if (conversationCompleted) {
      progress.totalConversations++;
      progress.weeklyProgress.conversations++;
    }
    
    if (messagesSent) {
      progress.totalMessages += messagesSent;
      progress.weeklyProgress.messages += messagesSent;
    }
    
    if (practiceSessionCompleted) {
      progress.totalPracticeSessions++;
      progress.weeklyProgress.practiceSessions++;
      progress.lastPracticeDate = new Date();
      
      // Update streak
      const today = new Date();
      const lastPractice = progress.lastPracticeDate;
      if (lastPractice) {
        const daysDiff = Math.floor((today - lastPractice) / (1000 * 60 * 60 * 24));
        if (daysDiff <= 1) {
          progress.streak++;
        } else {
          progress.streak = 1;
        }
      } else {
        progress.streak = 1;
      }
    }
    
    // Update scores
    if (pronunciationScore !== undefined) {
      progress.pronunciationScore = Math.max(progress.pronunciationScore, pronunciationScore);
    }
    if (grammarScore !== undefined) {
      progress.grammarScore = Math.max(progress.grammarScore, grammarScore);
    }
    if (vocabularyScore !== undefined) {
      progress.vocabularyScore = Math.max(progress.vocabularyScore, vocabularyScore);
    }
    
    // Calculate overall score
    progress.overallScore = Math.round(
      (progress.pronunciationScore + progress.grammarScore + progress.vocabularyScore) / 3
    );
    
    // Check for achievements
    const newAchievements = checkAchievements(progress);
    progress.achievements = [...progress.achievements, ...newAchievements];
    
    res.json({ 
      progress,
      newAchievements,
      message: 'Progress updated successfully'
    });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Check achievements
function checkAchievements(progress) {
  const newAchievements = [];
  
  // Conversation achievements
  if (progress.totalConversations >= 1 && !progress.achievements.includes('first_conversation')) {
    newAchievements.push({
      id: 'first_conversation',
      title: 'First Conversation',
      description: 'Completed your first conversation',
      icon: '💬',
      points: 10
    });
  }
  
  if (progress.totalConversations >= 10 && !progress.achievements.includes('conversation_master')) {
    newAchievements.push({
      id: 'conversation_master',
      title: 'Conversation Master',
      description: 'Completed 10 conversations',
      icon: '🎯',
      points: 50
    });
  }
  
  // Practice achievements
  if (progress.totalPracticeSessions >= 5 && !progress.achievements.includes('practice_beginner')) {
    newAchievements.push({
      id: 'practice_beginner',
      title: 'Practice Beginner',
      description: 'Completed 5 practice sessions',
      icon: '🎤',
      points: 25
    });
  }
  
  if (progress.totalPracticeSessions >= 20 && !progress.achievements.includes('practice_expert')) {
    newAchievements.push({
      id: 'practice_expert',
      title: 'Practice Expert',
      description: 'Completed 20 practice sessions',
      icon: '🏆',
      points: 100
    });
  }
  
  // Streak achievements
  if (progress.streak >= 7 && !progress.achievements.includes('week_warrior')) {
    newAchievements.push({
      id: 'week_warrior',
      title: 'Week Warrior',
      description: 'Maintained a 7-day practice streak',
      icon: '🔥',
      points: 75
    });
  }
  
  if (progress.streak >= 30 && !progress.achievements.includes('month_master')) {
    newAchievements.push({
      id: 'month_master',
      title: 'Month Master',
      description: 'Maintained a 30-day practice streak',
      icon: '👑',
      points: 200
    });
  }
  
  // Score achievements
  if (progress.overallScore >= 80 && !progress.achievements.includes('high_achiever')) {
    newAchievements.push({
      id: 'high_achiever',
      title: 'High Achiever',
      description: 'Reached an overall score of 80+',
      icon: '⭐',
      points: 150
    });
  }
  
  return newAchievements;
}

// Get leaderboard
router.get('/leaderboard/:language', (req, res) => {
  try {
    const { language } = req.params;
    
    // Mock leaderboard data
    const leaderboard = [
      {
        userId: 'user1',
        username: 'LanguageLover',
        overallScore: 95,
        totalConversations: 45,
        streak: 15
      },
      {
        userId: 'user2',
        username: 'PolyglotPro',
        overallScore: 92,
        totalConversations: 38,
        streak: 12
      },
      {
        userId: 'user3',
        username: 'SpeakMaster',
        overallScore: 88,
        totalConversations: 32,
        streak: 8
      },
      {
        userId: 'user4',
        username: 'LinguaLearner',
        overallScore: 85,
        totalConversations: 28,
        streak: 6
      },
      {
        userId: 'user5',
        username: 'WordWizard',
        overallScore: 82,
        totalConversations: 25,
        streak: 5
      }
    ];
    
    res.json({ leaderboard });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get weekly goals
router.get('/goals/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const progress = userProgress.find(p => p.userId === userId);
    
    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }
    
    const goals = {
      weekly: progress.weeklyGoals,
      progress: progress.weeklyProgress,
      completion: {
        conversations: Math.round((progress.weeklyProgress.conversations / progress.weeklyGoals.conversations) * 100),
        practiceSessions: Math.round((progress.weeklyProgress.practiceSessions / progress.weeklyGoals.practiceSessions) * 100),
        messages: Math.round((progress.weeklyProgress.messages / progress.weeklyGoals.messages) * 100)
      }
    };
    
    res.json({ goals });
  } catch (error) {
    console.error('Get goals error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update weekly goals
router.put('/goals/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const { conversations, practiceSessions, messages } = req.body;
    
    let progress = userProgress.find(p => p.userId === userId);
    
    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }
    
    if (conversations !== undefined) progress.weeklyGoals.conversations = conversations;
    if (practiceSessions !== undefined) progress.weeklyGoals.practiceSessions = practiceSessions;
    if (messages !== undefined) progress.weeklyGoals.messages = messages;
    
    res.json({ 
      message: 'Goals updated successfully',
      goals: progress.weeklyGoals
    });
  } catch (error) {
    console.error('Update goals error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Reset weekly progress (called weekly)
router.post('/reset-weekly/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const progress = userProgress.find(p => p.userId === userId);
    
    if (!progress) {
      return res.status(404).json({ message: 'Progress not found' });
    }
    
    progress.weeklyProgress = {
      conversations: 0,
      practiceSessions: 0,
      messages: 0
    };
    
    res.json({ message: 'Weekly progress reset successfully' });
  } catch (error) {
    console.error('Reset weekly error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
