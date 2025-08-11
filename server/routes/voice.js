const express = require('express');
const multer = require('multer');
const router = express.Router();

// Configure multer for audio file uploads
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('audio/')) {
      cb(null, true);
    } else {
      cb(new Error('Only audio files are allowed'), false);
    }
  }
});

// Process voice input
router.post('/process', upload.single('audio'), async (req, res) => {
  try {
    const { language, text } = req.body;
    const audioFile = req.file;

    if (!audioFile) {
      return res.status(400).json({ message: 'No audio file provided' });
    }

    // Mock voice processing (in production, integrate with speech recognition API)
    const pronunciationAnalysis = await analyzePronunciation(audioFile, text, language);
    
    res.json({
      transcription: pronunciationAnalysis.transcription,
      pronunciation: pronunciationAnalysis.pronunciation,
      feedback: pronunciationAnalysis.feedback,
      suggestions: pronunciationAnalysis.suggestions
    });
  } catch (error) {
    console.error('Voice processing error:', error);
    res.status(500).json({ message: 'Error processing voice input' });
  }
});

// Analyze pronunciation
async function analyzePronunciation(audioFile, expectedText, language) {
  // Mock pronunciation analysis
  // In production, this would use speech recognition and pronunciation APIs
  
  const mockResults = {
    spanish: {
      transcription: 'Hola, ¿cómo estás?',
      pronunciation: {
        score: 85,
        accuracy: 0.85,
        fluency: 0.78,
        intonation: 0.82
      },
      feedback: 'Good pronunciation! Your "h" sound is clear and natural.',
      suggestions: [
        'Practice rolling your "r" sound more',
        'Try to emphasize the accent marks in words like "cómo"',
        'Work on the "ñ" sound in words like "niño"'
      ]
    },
    french: {
      transcription: 'Bonjour, comment allez-vous?',
      pronunciation: {
        score: 78,
        accuracy: 0.78,
        fluency: 0.72,
        intonation: 0.85
      },
      feedback: 'Nice French accent! Your nasal sounds are improving.',
      suggestions: [
        'Practice the French "r" sound more',
        'Work on nasal vowels like "on" and "en"',
        'Try to link words together more naturally'
      ]
    },
    english: {
      transcription: 'Hello, how are you?',
      pronunciation: {
        score: 92,
        accuracy: 0.92,
        fluency: 0.88,
        intonation: 0.90
      },
      feedback: 'Excellent pronunciation! Very clear and natural.',
      suggestions: [
        'Great work on the "th" sound',
        'Your intonation patterns are very natural',
        'Keep practicing to maintain this level'
      ]
    }
  };

  return mockResults[language] || mockResults.english;
}

// Get pronunciation exercises
router.get('/exercises/:language/:level', (req, res) => {
  try {
    const { language, level } = req.params;
    
    const exercises = {
      spanish: {
        beginner: [
          {
            text: 'Hola, ¿cómo estás?',
            difficulty: 'easy',
            focus: 'Basic greetings and "h" sound',
            audioUrl: '/audio/spanish/hello.mp3'
          },
          {
            text: 'Me llamo María',
            difficulty: 'easy',
            focus: 'Double "l" sound',
            audioUrl: '/audio/spanish/name.mp3'
          },
          {
            text: 'Gracias por tu ayuda',
            difficulty: 'medium',
            focus: 'Rolling "r" sound',
            audioUrl: '/audio/spanish/thanks.mp3'
          }
        ],
        intermediate: [
          {
            text: '¿Podrías ayudarme con esto?',
            difficulty: 'medium',
            focus: 'Subjunctive mood pronunciation',
            audioUrl: '/audio/spanish/help.mp3'
          },
          {
            text: 'Me gustaría viajar a España',
            difficulty: 'medium',
            focus: 'Soft "g" and "j" sounds',
            audioUrl: '/audio/spanish/travel.mp3'
          }
        ],
        advanced: [
          {
            text: 'La pronunciación es fundamental para la comunicación',
            difficulty: 'hard',
            focus: 'Complex sentence intonation',
            audioUrl: '/audio/spanish/pronunciation.mp3'
          }
        ]
      },
      french: {
        beginner: [
          {
            text: 'Bonjour, comment allez-vous?',
            difficulty: 'easy',
            focus: 'Nasal sounds and French "r"',
            audioUrl: '/audio/french/hello.mp3'
          },
          {
            text: 'Je m\'appelle Pierre',
            difficulty: 'easy',
            focus: 'French "j" and liaison',
            audioUrl: '/audio/french/name.mp3'
          }
        ],
        intermediate: [
          {
            text: 'Pourriez-vous m\'aider?',
            difficulty: 'medium',
            focus: 'Formal expressions and liaisons',
            audioUrl: '/audio/french/help.mp3'
          }
        ],
        advanced: [
          {
            text: 'L\'accent français est très important pour la communication',
            difficulty: 'hard',
            focus: 'Complex liaisons and intonation',
            audioUrl: '/audio/french/accent.mp3'
          }
        ]
      }
    };

    const languageExercises = exercises[language] || exercises.spanish;
    const levelExercises = languageExercises[level] || languageExercises.beginner;

    res.json({ exercises: levelExercises });
  } catch (error) {
    console.error('Get exercises error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Save pronunciation practice session
router.post('/practice-session', (req, res) => {
  try {
    const { userId, language, exerciseId, score, feedback } = req.body;
    
    // In production, save to database
    console.log('Practice session saved:', {
      userId,
      language,
      exerciseId,
      score,
      feedback,
      timestamp: new Date()
    });
    
    res.json({ message: 'Practice session saved successfully' });
  } catch (error) {
    console.error('Save practice session error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get pronunciation statistics
router.get('/stats/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    
    // Mock statistics (in production, fetch from database)
    const stats = {
      totalSessions: 25,
      averageScore: 82,
      bestScore: 95,
      languages: ['spanish', 'french'],
      improvement: {
        spanish: 15,
        french: 8
      },
      recentScores: [85, 78, 92, 88, 90]
    };
    
    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
