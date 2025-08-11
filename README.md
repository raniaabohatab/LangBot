# Language Learning Chatbot

A comprehensive language learning application that simulates conversations in different languages, provides voice recognition and pronunciation feedback, and includes gamified achievements for learning milestones.

## Features

### 🗣️ Voice Recognition and Pronunciation Correction
- Real-time voice input processing
- Pronunciation scoring and feedback
- Audio playback for practice phrases
- Detailed pronunciation analysis (accuracy, fluency, intonation)

### 🎯 Adaptive Difficulty Based on Learner's Progress
- Dynamic conversation complexity adjustment
- Personalized learning paths
- Progress-based exercise selection
- Skill level tracking and recommendations

### 💬 Feedback on Written Text
- Grammar and vocabulary suggestions
- Contextual feedback on conversations
- Real-time correction and improvement tips
- Learning suggestions based on proficiency level

### 🏆 Gamified Achievements for Conversation Milestones
- Achievement system with points and badges
- Progress tracking and statistics
- Leaderboards for competitive learning
- Weekly goals and streak tracking

## Tech Stack

### Backend
- **Node.js** with Express.js
- **Socket.IO** for real-time communication
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads
- **MongoDB** (ready for integration)

### Frontend
- **React 18** with functional components and hooks
- **React Router** for navigation
- **Socket.IO Client** for real-time features
- **Framer Motion** for animations
- **Tailwind CSS** for styling
- **React Icons** for UI icons
- **React Hot Toast** for notifications
- **Axios** for API calls

## Installation and Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Backend Setup

1. Install server dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
PORT=5000
JWT_SECRET=your-secret-key-here
MONGODB_URI=your-mongodb-connection-string
```

3. Start the server:
```bash
npm run server
```

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install client dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

### Full Stack Development

To run both backend and frontend simultaneously:
```bash
npm run dev
```

## Project Structure

```
Language App/
├── server/
│   ├── index.js              # Main server file
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   ├── chat.js           # Chat and conversation routes
│   │   ├── voice.js          # Voice processing routes
│   │   └── progress.js       # Progress tracking routes
│   └── package.json
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/         # Authentication components
│   │   │   ├── chat/         # Chat interface components
│   │   │   ├── voice/        # Voice practice components
│   │   │   ├── progress/     # Progress tracking components
│   │   │   ├── profile/      # User profile components
│   │   │   └── common/       # Shared components
│   │   ├── contexts/         # React contexts
│   │   ├── App.js            # Main app component
│   │   └── index.js          # App entry point
│   ├── tailwind.config.js    # Tailwind configuration
│   └── package.json
├── package.json              # Root package.json
└── README.md
```

## Key Features Implementation

### 1. Real-time Chat Interface
- Socket.IO integration for instant messaging
- Message history and conversation management
- Adaptive responses based on user proficiency
- Grammar and vocabulary feedback

### 2. Voice Practice System
- Pronunciation exercises with audio playback
- Voice recording and analysis
- Detailed feedback on pronunciation accuracy
- Progress tracking for voice sessions

### 3. Progress Tracking
- Comprehensive statistics dashboard
- Achievement system with unlockable badges
- Weekly goals and progress visualization
- Leaderboards for competitive learning

### 4. User Authentication
- Secure JWT-based authentication
- User registration and login
- Profile management
- Password security with bcrypt

### 5. Responsive Design
- Mobile-first responsive design
- Modern UI with Tailwind CSS
- Smooth animations with Framer Motion
- Accessible and user-friendly interface

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Chat
- `GET /api/chat/history` - Get conversation history
- `POST /api/chat/conversation` - Create new conversation
- `POST /api/chat/conversation/:id/message` - Add message to conversation
- `GET /api/chat/suggestions/:language/:level` - Get conversation suggestions

### Voice Practice
- `POST /api/voice/process` - Process voice input
- `GET /api/voice/exercises/:language/:level` - Get pronunciation exercises
- `POST /api/voice/practice-session` - Save practice session
- `GET /api/voice/stats/:userId` - Get pronunciation statistics

### Progress Tracking
- `GET /api/progress/:userId` - Get user progress
- `PUT /api/progress/:userId` - Update progress
- `GET /api/progress/leaderboard/:language` - Get leaderboard
- `GET /api/progress/goals/:userId` - Get weekly goals
- `PUT /api/progress/goals/:userId` - Update weekly goals

## Socket.IO Events

### Client to Server
- `join-conversation` - Join a conversation room
- `send-message` - Send a message to the chatbot
- `voice-input` - Send voice input for processing

### Server to Client
- `receive-message` - Receive chatbot response
- `voice-response` - Receive voice processing results
- `error` - Error notifications

## Future Enhancements

### Planned Features
- **AI Integration**: OpenAI GPT integration for more natural conversations
- **Speech Recognition**: Web Speech API integration for real voice processing
- **Database**: MongoDB integration for persistent data storage
- **Real-time Translation**: Google Translate API integration
- **Video Calls**: WebRTC integration for video conversations
- **Mobile App**: React Native mobile application
- **Social Features**: Friend system and group conversations
- **Advanced Analytics**: Detailed learning analytics and insights

### Technical Improvements
- **Testing**: Unit and integration tests
- **CI/CD**: Automated deployment pipeline
- **Performance**: Caching and optimization
- **Security**: Rate limiting and input validation
- **Monitoring**: Error tracking and performance monitoring

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository or contact the development team.

---

**Happy Learning! 🌍🗣️**
