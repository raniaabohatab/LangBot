const express = require('express');
const router = express.Router();

// Mock conversation database
let conversations = [];

// Get conversation history
router.get('/history', (req, res) => {
  try {
    const userId = req.query.userId;
    const userConversations = conversations.filter(conv => conv.userId === userId);
    
    res.json({
      conversations: userConversations.map(conv => ({
        id: conv.id,
        title: conv.title,
        language: conv.language,
        messageCount: conv.messages.length,
        lastMessage: conv.messages[conv.messages.length - 1]?.timestamp,
        createdAt: conv.createdAt
      }))
    });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get specific conversation
router.get('/conversation/:id', (req, res) => {
  try {
    const conversationId = req.params.id;
    const conversation = conversations.find(conv => conv.id === conversationId);
    
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }
    
    res.json({ conversation });
  } catch (error) {
    console.error('Get conversation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new conversation
router.post('/conversation', (req, res) => {
  try {
    const { userId, language, topic } = req.body;
    
    const newConversation = {
      id: Date.now().toString(),
      userId,
      language,
      topic: topic || 'General conversation',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    conversations.push(newConversation);
    
    res.status(201).json({
      message: 'Conversation created successfully',
      conversation: newConversation
    });
  } catch (error) {
    console.error('Create conversation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add message to conversation
router.post('/conversation/:id/message', (req, res) => {
  try {
    const conversationId = req.params.id;
    const { message, sender, feedback, suggestions } = req.body;
    
    const conversation = conversations.find(conv => conv.id === conversationId);
    if (!conversation) {
      return res.status(404).json({ message: 'Conversation not found' });
    }
    
    const newMessage = {
      id: Date.now().toString(),
      content: message,
      sender, // 'user' or 'bot'
      feedback,
      suggestions,
      timestamp: new Date()
    };
    
    conversation.messages.push(newMessage);
    conversation.updatedAt = new Date();
    
    res.json({
      message: 'Message added successfully',
      messageData: newMessage
    });
  } catch (error) {
    console.error('Add message error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get conversation suggestions
router.get('/suggestions/:language/:level', (req, res) => {
  try {
    const { language, level } = req.params;
    
    const suggestions = {
      spanish: {
        beginner: [
          'Introduce yourself',
          'Ask about the weather',
          'Order food at a restaurant',
          'Ask for directions',
          'Talk about your family'
        ],
        intermediate: [
          'Discuss your hobbies',
          'Talk about travel plans',
          'Describe your daily routine',
          'Share your opinions',
          'Discuss current events'
        ],
        advanced: [
          'Debate social issues',
          'Discuss literature and art',
          'Share professional experiences',
          'Analyze cultural differences',
          'Express complex emotions'
        ]
      },
      french: {
        beginner: [
          'Se présenter',
          'Demander le temps qu\'il fait',
          'Commander au restaurant',
          'Demander son chemin',
          'Parler de sa famille'
        ],
        intermediate: [
          'Discuter de ses passe-temps',
          'Parler de voyages',
          'Décrire sa routine quotidienne',
          'Partager ses opinions',
          'Discuter de l\'actualité'
        ],
        advanced: [
          'Débattre de questions sociales',
          'Discuter de littérature et d\'art',
          'Partager des expériences professionnelles',
          'Analyser les différences culturelles',
          'Exprimer des émotions complexes'
        ]
      }
    };
    
    const topics = suggestions[language]?.[level] || suggestions.spanish.beginner;
    
    res.json({ suggestions: topics });
  } catch (error) {
    console.error('Get suggestions error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete conversation
router.delete('/conversation/:id', (req, res) => {
  try {
    const conversationId = req.params.id;
    const conversationIndex = conversations.findIndex(conv => conv.id === conversationId);
    
    if (conversationIndex === -1) {
      return res.status(404).json({ message: 'Conversation not found' });
    }
    
    conversations.splice(conversationIndex, 1);
    
    res.json({ message: 'Conversation deleted successfully' });
  } catch (error) {
    console.error('Delete conversation error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
