import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMic, 
  FiMicOff, 
  FiPlay, 
  FiPause, 
  FiVolume2,
  FiVolumeX,
  FiTarget,
  FiCheck,
  FiX,
  FiRefreshCw
} from 'react-icons/fi';
import axios from 'axios';
import toast from 'react-hot-toast';

const VoicePractice = () => {
  const { user } = useAuth();
  const [exercises, setExercises] = useState([]);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [pronunciationScore, setPronunciationScore] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState(user?.targetLanguage || 'spanish');
  const [selectedLevel, setSelectedLevel] = useState(user?.proficiencyLevel || 'beginner');
  const [loading, setLoading] = useState(true);
  const [sessionStats, setSessionStats] = useState({
    completed: 0,
    total: 0,
    averageScore: 0
  });

  useEffect(() => {
    fetchExercises();
  }, [selectedLanguage, selectedLevel]);

  const fetchExercises = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/voice/exercises/${selectedLanguage}/${selectedLevel}`);
      setExercises(response.data.exercises);
      setSessionStats(prev => ({ ...prev, total: response.data.exercises.length }));
      setCurrentExercise(0);
    } catch (error) {
      console.error('Error fetching exercises:', error);
      toast.error('Failed to load exercises');
    } finally {
      setLoading(false);
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    setPronunciationScore(null);
    setFeedback(null);
    
    // Mock recording (in production, use Web Speech API)
    setTimeout(() => {
      stopRecording();
    }, 5000);
  };

  const stopRecording = async () => {
    setIsRecording(false);
    
    // Mock pronunciation analysis
    const mockScore = Math.floor(Math.random() * 30) + 70; // 70-100
    const mockFeedback = {
      score: mockScore,
      accuracy: mockScore / 100,
      fluency: (mockScore - 10) / 100,
      intonation: (mockScore + 5) / 100,
      feedback: getMockFeedback(mockScore),
      suggestions: getMockSuggestions(selectedLanguage)
    };
    
    setPronunciationScore(mockFeedback);
    setFeedback(mockFeedback);
    
    // Save practice session
    try {
      await axios.post('/api/voice/practice-session', {
        userId: user.id,
        language: selectedLanguage,
        exerciseId: exercises[currentExercise]?.id || currentExercise,
        score: mockScore,
        feedback: mockFeedback.feedback
      });
    } catch (error) {
      console.error('Error saving practice session:', error);
    }
    
    toast.success(`Pronunciation score: ${mockScore}%`);
  };

  const getMockFeedback = (score) => {
    if (score >= 90) return "Excellent pronunciation! Very clear and natural.";
    if (score >= 80) return "Great pronunciation! Minor improvements needed.";
    if (score >= 70) return "Good pronunciation! Keep practicing for better clarity.";
    return "Keep practicing! Focus on the suggested areas for improvement.";
  };

  const getMockSuggestions = (language) => {
    const suggestions = {
      spanish: [
        "Practice rolling your 'r' sound more",
        "Emphasize accent marks in words like 'cómo'",
        "Work on the 'ñ' sound in words like 'niño'"
      ],
      french: [
        "Practice the French 'r' sound more",
        "Work on nasal vowels like 'on' and 'en'",
        "Try to link words together more naturally"
      ]
    };
    return suggestions[language] || suggestions.spanish;
  };

  const playAudio = () => {
    setIsPlaying(true);
    // Mock audio playback
    setTimeout(() => {
      setIsPlaying(false);
    }, 2000);
  };

  const nextExercise = () => {
    if (currentExercise < exercises.length - 1) {
      setCurrentExercise(currentExercise + 1);
      setPronunciationScore(null);
      setFeedback(null);
      setSessionStats(prev => ({ ...prev, completed: prev.completed + 1 }));
    } else {
      toast.success('Session completed! Great job!');
    }
  };

  const resetSession = () => {
    setCurrentExercise(0);
    setPronunciationScore(null);
    setFeedback(null);
    setSessionStats({ completed: 0, total: exercises.length, averageScore: 0 });
    toast.success('Session reset!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const exercise = exercises[currentExercise];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Voice Practice</h1>
        <p className="text-gray-600">
          Improve your pronunciation with interactive exercises
        </p>
      </div>

      {/* Language and Level Selector */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Language
            </label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="spanish">Spanish</option>
              <option value="french">French</option>
              <option value="german">German</option>
              <option value="italian">Italian</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Level
            </label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Session Progress</h2>
          <button
            onClick={resetSession}
            className="flex items-center px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors duration-200"
          >
            <FiRefreshCw className="h-4 w-4 mr-1" />
            Reset
          </button>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progress</span>
              <span>{sessionStats.completed} / {sessionStats.total}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${sessionStats.total > 0 ? (sessionStats.completed / sessionStats.total) * 100 : 0}%`
                }}
              ></div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Average Score</p>
            <p className="text-lg font-semibold text-indigo-600">
              {sessionStats.averageScore > 0 ? `${sessionStats.averageScore}%` : 'N/A'}
            </p>
          </div>
        </div>
      </div>

      {/* Current Exercise */}
      {exercise && (
        <motion.div
          key={currentExercise}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Exercise {currentExercise + 1} of {exercises.length}
            </h3>
            <p className="text-gray-600">{exercise.focus}</p>
          </div>

          {/* Exercise Text */}
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-gray-900">Practice this phrase:</h4>
              <button
                onClick={playAudio}
                disabled={isPlaying}
                className="flex items-center px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors duration-200"
              >
                {isPlaying ? <FiPause className="h-4 w-4" /> : <FiPlay className="h-4 w-4" />}
                <span className="ml-2">Play</span>
              </button>
            </div>
            <p className="text-2xl font-medium text-gray-900 text-center">{exercise.text}</p>
          </div>

          {/* Recording Controls */}
          <div className="text-center mb-6">
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`inline-flex items-center px-6 py-3 rounded-full text-lg font-medium transition-all duration-200 ${
                isRecording
                  ? 'bg-red-500 text-white recording-pulse'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
            >
              {isRecording ? (
                <>
                  <FiMicOff className="h-6 w-6 mr-2" />
                  Stop Recording
                </>
              ) : (
                <>
                  <FiMic className="h-6 w-6 mr-2" />
                  Start Recording
                </>
              )}
            </button>
          </div>

          {/* Pronunciation Score */}
          {pronunciationScore && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 mb-6"
            >
              <div className="text-center mb-4">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">Pronunciation Score</h4>
                <div className="text-4xl font-bold text-indigo-600">{pronunciationScore.score}%</div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Accuracy</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {Math.round(pronunciationScore.accuracy * 100)}%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Fluency</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {Math.round(pronunciationScore.fluency * 100)}%
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600">Intonation</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {Math.round(pronunciationScore.intonation * 100)}%
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4">
                <p className="text-sm text-gray-700 mb-3">
                  <strong>Feedback:</strong> {pronunciationScore.feedback}
                </p>
                {pronunciationScore.suggestions && (
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Suggestions:</p>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {pronunciationScore.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start">
                          <FiTarget className="h-4 w-4 text-indigo-500 mr-2 mt-0.5 flex-shrink-0" />
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* Navigation */}
          <div className="flex justify-center">
            <button
              onClick={nextExercise}
              disabled={!pronunciationScore || currentExercise >= exercises.length - 1}
              className="px-6 py-3 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {currentExercise >= exercises.length - 1 ? 'Complete Session' : 'Next Exercise'}
            </button>
          </div>
        </motion.div>
      )}

      {/* Session Complete */}
      {currentExercise >= exercises.length && exercises.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center"
        >
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Session Complete!</h2>
          <p className="text-gray-600 mb-6">
            Great job! You've completed all exercises in this session.
          </p>
          <button
            onClick={resetSession}
            className="px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-200"
          >
            Start New Session
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default VoicePractice;
