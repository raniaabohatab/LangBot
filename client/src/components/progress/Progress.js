import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { 
  FiTrendingUp, 
  FiAward, 
  FiTarget, 
  FiCalendar,
  FiBarChart,
  FiStar,
  FiZap
} from 'react-icons/fi';
import axios from 'axios';

const Progress = () => {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [goals, setGoals] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [progressRes, leaderboardRes, goalsRes] = await Promise.all([
        axios.get(`/api/progress/${user.id}`),
        axios.get(`/api/progress/leaderboard/${user.targetLanguage}`),
        axios.get(`/api/progress/goals/${user.id}`)
      ]);

      setProgress(progressRes.data.progress);
      setLeaderboard(leaderboardRes.data.leaderboard);
      setGoals(goalsRes.data.goals);
    } catch (error) {
      console.error('Error fetching progress data:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateGoals = async (newGoals) => {
    try {
      await axios.put(`/api/progress/goals/${user.id}`, newGoals);
      setGoals(prev => ({ ...prev, weekly: newGoals }));
      toast.success('Goals updated successfully!');
    } catch (error) {
      console.error('Error updating goals:', error);
      toast.error('Failed to update goals');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', name: 'Overview', icon: FiBarChart },
    { id: 'achievements', name: 'Achievements', icon: FiAward },
    { id: 'leaderboard', name: 'Leaderboard', icon: FiAward },
    { id: 'goals', name: 'Goals', icon: FiTarget }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Progress</h1>
        <p className="text-gray-600">
          Track your language learning journey and celebrate your achievements
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="mr-2 h-4 w-4" />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && <OverviewTab progress={progress} />}
          {activeTab === 'achievements' && <AchievementsTab progress={progress} />}
          {activeTab === 'leaderboard' && <LeaderboardTab leaderboard={leaderboard} />}
          {activeTab === 'goals' && <GoalsTab goals={goals} onUpdateGoals={updateGoals} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// Overview Tab Component
const OverviewTab = ({ progress }) => {
  const stats = [
    {
      title: 'Total Conversations',
      value: progress?.totalConversations || 0,
      icon: FiTrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Practice Sessions',
      value: progress?.totalPracticeSessions || 0,
      icon: FiTarget,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Current Streak',
      value: progress?.streak || 0,
      icon: FiZap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'Overall Score',
      value: `${progress?.overallScore || 0}%`,
      icon: FiStar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
            >
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Score Breakdown */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Score Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Pronunciation</span>
              <span className="text-sm font-semibold text-gray-900">{progress?.pronunciationScore || 0}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress?.pronunciationScore || 0}%` }}
              ></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Grammar</span>
              <span className="text-sm font-semibold text-gray-900">{progress?.grammarScore || 0}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress?.grammarScore || 0}%` }}
              ></div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Vocabulary</span>
              <span className="text-sm font-semibold text-gray-900">{progress?.vocabularyScore || 0}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress?.vocabularyScore || 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {progress?.achievements && progress.achievements.length > 0 ? (
            progress.achievements.slice(-3).map((achievement, index) => (
              <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="text-2xl mr-3">{achievement.icon}</div>
                <div>
                  <p className="font-medium text-gray-900">{achievement.title}</p>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-center py-4">No recent activity</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Achievements Tab Component
const AchievementsTab = ({ progress }) => {
  const allAchievements = [
    {
      id: 'first_conversation',
      title: 'First Conversation',
      description: 'Complete your first conversation',
      icon: '💬',
      points: 10,
      unlocked: progress?.achievements?.some(a => a.id === 'first_conversation') || false
    },
    {
      id: 'conversation_master',
      title: 'Conversation Master',
      description: 'Complete 10 conversations',
      icon: '🎯',
      points: 50,
      unlocked: progress?.achievements?.some(a => a.id === 'conversation_master') || false
    },
    {
      id: 'practice_beginner',
      title: 'Practice Beginner',
      description: 'Complete 5 practice sessions',
      icon: '🎤',
      points: 25,
      unlocked: progress?.achievements?.some(a => a.id === 'practice_beginner') || false
    },
    {
      id: 'practice_expert',
      title: 'Practice Expert',
      description: 'Complete 20 practice sessions',
      icon: '🏆',
      points: 100,
      unlocked: progress?.achievements?.some(a => a.id === 'practice_expert') || false
    },
    {
      id: 'week_warrior',
      title: 'Week Warrior',
      description: 'Maintain a 7-day practice streak',
      icon: '🔥',
      points: 75,
      unlocked: progress?.achievements?.some(a => a.id === 'week_warrior') || false
    },
    {
      id: 'month_master',
      title: 'Month Master',
      description: 'Maintain a 30-day practice streak',
      icon: '👑',
      points: 200,
      unlocked: progress?.achievements?.some(a => a.id === 'month_master') || false
    },
    {
      id: 'high_achiever',
      title: 'High Achiever',
      description: 'Reach an overall score of 80+',
      icon: '⭐',
      points: 150,
      unlocked: progress?.achievements?.some(a => a.id === 'high_achiever') || false
    }
  ];

  return (
    <div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Achievements</h3>
        <p className="text-gray-600">
          {allAchievements.filter(a => a.unlocked).length} of {allAchievements.length} achievements unlocked
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allAchievements.map((achievement, index) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`p-6 rounded-lg border-2 transition-all duration-200 ${
              achievement.unlocked
                ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200'
                : 'bg-gray-50 border-gray-200 opacity-60'
            }`}
          >
            <div className="text-center">
              <div className={`text-4xl mb-3 ${achievement.unlocked ? '' : 'grayscale'}`}>
                {achievement.icon}
              </div>
              <h4 className={`font-semibold mb-2 ${achievement.unlocked ? 'text-gray-900' : 'text-gray-500'}`}>
                {achievement.title}
              </h4>
              <p className={`text-sm mb-3 ${achievement.unlocked ? 'text-gray-600' : 'text-gray-400'}`}>
                {achievement.description}
              </p>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                achievement.unlocked
                  ? 'bg-yellow-100 text-yellow-800'
                  : 'bg-gray-100 text-gray-500'
              }`}>
                {achievement.points} points
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Leaderboard Tab Component
const LeaderboardTab = ({ leaderboard }) => {
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Leaderboard</h3>
        <p className="text-gray-600">Top performers in your language</p>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div className="grid grid-cols-4 gap-4 text-sm font-medium text-gray-700">
            <div>Rank</div>
            <div>User</div>
            <div>Score</div>
            <div>Conversations</div>
          </div>
        </div>
        <div className="divide-y divide-gray-200">
          {leaderboard.map((user, index) => (
            <motion.div
              key={user.userId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="px-6 py-4 hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="flex items-center">
                  {index < 3 ? (
                    <span className="text-2xl mr-2">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </span>
                  ) : (
                    <span className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                      {index + 1}
                    </span>
                  )}
                </div>
                <div className="font-medium text-gray-900">{user.username}</div>
                <div className="text-indigo-600 font-semibold">{user.overallScore}%</div>
                <div className="text-gray-600">{user.totalConversations}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Goals Tab Component
const GoalsTab = ({ goals, onUpdateGoals }) => {
  const [editingGoals, setEditingGoals] = useState(false);
  const [newGoals, setNewGoals] = useState({
    conversations: goals?.weekly?.conversations || 5,
    practiceSessions: goals?.weekly?.practiceSessions || 10,
    messages: goals?.weekly?.messages || 50
  });

  const handleSaveGoals = () => {
    onUpdateGoals(newGoals);
    setEditingGoals(false);
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Weekly Goals</h3>
          <p className="text-gray-600">Set and track your weekly learning targets</p>
        </div>
        <button
          onClick={() => setEditingGoals(!editingGoals)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-200"
        >
          {editingGoals ? 'Cancel' : 'Edit Goals'}
        </button>
      </div>

      <div className="space-y-6">
        {goals && (
          <>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Conversations</h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Progress</span>
                <span className="text-sm font-medium text-gray-900">
                  {goals.progress?.conversations || 0} / {goals.weekly?.conversations || 0}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                  style={{
                    width: `${goals.completion?.conversations || 0}%`
                  }}
                ></div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Practice Sessions</h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Progress</span>
                <span className="text-sm font-medium text-gray-900">
                  {goals.progress?.practiceSessions || 0} / {goals.weekly?.practiceSessions || 0}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-green-600 h-3 rounded-full transition-all duration-300"
                  style={{
                    width: `${goals.completion?.practiceSessions || 0}%`
                  }}
                ></div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Messages</h4>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Progress</span>
                <span className="text-sm font-medium text-gray-900">
                  {goals.progress?.messages || 0} / {goals.weekly?.messages || 0}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-purple-600 h-3 rounded-full transition-all duration-300"
                  style={{
                    width: `${goals.completion?.messages || 0}%`
                  }}
                ></div>
              </div>
            </div>
          </>
        )}

        {editingGoals && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6"
          >
            <h4 className="text-lg font-semibold text-gray-900 mb-4">Update Goals</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Conversations per week
                </label>
                <input
                  type="number"
                  value={newGoals.conversations}
                  onChange={(e) => setNewGoals(prev => ({ ...prev, conversations: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min="1"
                  max="50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Practice sessions per week
                </label>
                <input
                  type="number"
                  value={newGoals.practiceSessions}
                  onChange={(e) => setNewGoals(prev => ({ ...prev, practiceSessions: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min="1"
                  max="100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Messages per week
                </label>
                <input
                  type="number"
                  value={newGoals.messages}
                  onChange={(e) => setNewGoals(prev => ({ ...prev, messages: parseInt(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  min="1"
                  max="500"
                />
              </div>
            </div>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setEditingGoals(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveGoals}
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors duration-200"
              >
                Save Goals
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Progress;
