const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/build')));

// Import routes
const authRoutes = require('./routes/auth');
const chatRoutes = require('./routes/chat');
const voiceRoutes = require('./routes/voice');
const progressRoutes = require('./routes/progress');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/voice', voiceRoutes);
app.use('/api/progress', progressRoutes);

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('join-conversation', (data) => {
    socket.join(data.conversationId);
    console.log(`User ${socket.id} joined conversation ${data.conversationId}`);
  });

  socket.on('send-message', async (data) => {
    try {
      // Process message and get AI response
      const response = await processMessage(data.message, data.language, data.proficiencyLevel);
      
      // Emit response back to the user
      socket.emit('receive-message', {
        message: response.message,
        feedback: response.feedback,
        suggestions: response.suggestions,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error processing message:', error);
      socket.emit('error', { message: 'Error processing message' });
    }
  });

  socket.on('voice-input', async (data) => {
    try {
      // Process voice input
      const response = await processVoiceInput(data.audioData, data.language);
      
      socket.emit('voice-response', {
        transcription: response.transcription,
        pronunciation: response.pronunciation,
        feedback: response.feedback,
        timestamp: new Date()
      });
    } catch (error) {
      console.error('Error processing voice input:', error);
      socket.emit('error', { message: 'Error processing voice input' });
    }
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Message processing function
async function processMessage(message, language, proficiencyLevel) {
  // This would integrate with OpenAI or similar AI service
  // For now, returning mock response
  const responses = {
    'spanish': {
      beginner: {
        message: '¡Hola! ¿Cómo estás?',
        feedback: 'Great start! Try adding more context to your sentences.',
        suggestions: ['Try saying "¿Cómo te llamas?" to ask someone\'s name']
      },
      intermediate: {
        message: 'Me parece muy interesante lo que dices.',
        feedback: 'Good grammar! Consider using more complex sentence structures.',
        suggestions: ['Try using subjunctive mood: "Espero que tengas un buen día"']
      },
      advanced: {
        message: 'Tu dominio del idioma es impresionante.',
        feedback: 'Excellent! Your Spanish is very natural.',
        suggestions: ['Try incorporating more idiomatic expressions']
      }
    },
    'french': {
      beginner: {
        message: 'Bonjour! Comment allez-vous?',
        feedback: 'Perfect pronunciation! Keep practicing.',
        suggestions: ['Try asking "Quel est votre nom?"']
      },
      intermediate: {
        message: 'C\'est très intéressant ce que vous dites.',
        feedback: 'Good use of formal language!',
        suggestions: ['Try using the conditional: "Je voudrais..."']
      },
      advanced: {
        message: 'Votre maîtrise de la langue est remarquable.',
        feedback: 'Excellent French! Very natural expression.',
        suggestions: ['Try using more sophisticated vocabulary']
      }
    }
  };

  return responses[language]?.[proficiencyLevel] || responses.spanish.beginner;
}

// Voice processing function
async function processVoiceInput(audioData, language) {
  // This would integrate with speech recognition API
  // For now, returning mock response
  return {
    transcription: 'Hello, how are you?',
    pronunciation: {
      score: 85,
      feedback: 'Good pronunciation! Try to emphasize the "h" sound more.',
      suggestions: ['Practice the "th" sound in "the"']
    },
    feedback: 'Overall good pronunciation with room for improvement.'
  };
}

// Serve React app for non-API routes
app.get('*', (req, res) => {
  // Don't serve React app for API routes
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
