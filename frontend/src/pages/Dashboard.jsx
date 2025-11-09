import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('liked');
  const [likedPosts, setLikedPosts] = useState([]);
  const [favoritedPosts, setFavoritedPosts] = useState([]);
  const [ratedPosts, setRatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchDashboardData();
  }, [user, activeTab]);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'liked') {
        const response = await api.get('/posts/dashboard/liked');
        setLikedPosts(response.data);
      } else if (activeTab === 'favorited') {
        const response = await api.get('/posts/dashboard/favorited');
        setFavoritedPosts(response.data);
      } else if (activeTab === 'rated') {
        const response = await api.get('/posts/dashboard/rated');
        setRatedPosts(response.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentPosts = () => {
    switch (activeTab) {
      case 'liked':
        return likedPosts;
      case 'favorited':
        return favoritedPosts;
      case 'rated':
        return ratedPosts;
      default:
        return [];
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, @{user.username}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage your travel blog activity
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-8 border-b border-gray-200 dark:border-gray-700">
          {['liked', 'favorited', 'rated'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium transition-colors border-b-2 ${
                activeTab === tab
                  ? 'border-primary-600 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)} Posts
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card">
                <div className="skeleton h-48 w-full" />
                <div className="p-6">
                  <div className="skeleton h-4 w-20 mb-3" />
                  <div className="skeleton h-6 w-full mb-2" />
                  <div className="skeleton h-4 w-full mb-2" />
                </div>
              </div>
            ))}
          </div>
        ) : getCurrentPosts().length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getCurrentPosts().map((post) => (
              <PostCard key={post.post_id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500 dark:text-gray-400 mb-4">
              No {activeTab} posts yet.
            </p>
            <button
              onClick={() => navigate('/')}
              className="btn-primary"
            >
              Explore Posts
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

