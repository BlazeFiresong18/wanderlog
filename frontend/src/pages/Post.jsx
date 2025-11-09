import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { getUserCookie, addViewedPost } from '../utils/cookies';
import Navbar from '../components/Navbar';
import ReadingProgress from '../components/ReadingProgress';

const Post = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetchPost();
    fetchComments();
    recordView();
  }, [id]);

  const fetchPost = async () => {
    try {
      const response = await api.get(`/posts/${id}`);
      setPost(response.data);
    } catch (error) {
      console.error('Error fetching post:', error);
      toast.error('Failed to load post');
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await api.get(`/posts/${id}/comments`);
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    }
  };

  const recordView = async () => {
    try {
      const userCookie = getUserCookie();
      await api.post(`/posts/${id}/view`, { userCookie }, {
        headers: { 'user-cookie': userCookie }
      });
      addViewedPost(parseInt(id));
    } catch (error) {
      console.error('Error recording view:', error);
    }
  };

  const handleLike = async () => {
    try {
      const userCookie = getUserCookie();
      await api.post(`/posts/${id}/like`, { userCookie }, {
        headers: { 'user-cookie': userCookie }
      });
      setLiked(!liked);
      toast.success(liked ? 'Unliked' : 'Liked!');
      fetchPost();
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  const handleFavorite = async () => {
    try {
      const userCookie = getUserCookie();
      await api.post(`/posts/${id}/favorite`, { userCookie }, {
        headers: { 'user-cookie': userCookie }
      });
      setFavorited(!favorited);
      toast.success(favorited ? 'Removed from favorites' : 'Added to favorites!');
      fetchPost();
    } catch (error) {
      toast.error('Failed to favorite post');
    }
  };

  const handleRate = async (value) => {
    try {
      const userCookie = getUserCookie();
      await api.post(`/posts/${id}/rate`, { rating_value: value, userCookie }, {
        headers: { 'user-cookie': userCookie }
      });
      setRating(value);
      toast.success(`Rated ${value} stars!`);
      fetchPost();
    } catch (error) {
      toast.error('Failed to rate post');
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please login to comment');
      navigate('/login');
      return;
    }
    if (!comment.trim()) return;

    try {
      await api.post(`/posts/${id}/comment`, { content: comment });
      setComment('');
      toast.success('Comment added!');
      fetchComments();
    } catch (error) {
      toast.error('Failed to add comment');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="skeleton h-96 w-full mb-6" />
          <div className="skeleton h-8 w-3/4 mb-4" />
          <div className="skeleton h-4 w-full mb-2" />
          <div className="skeleton h-4 w-full mb-2" />
          <div className="skeleton h-4 w-2/3" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <button onClick={() => navigate('/')} className="btn-primary">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <ReadingProgress />
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Post Image */}
      {post.image_url && (
        <div className="relative h-96 w-full overflow-hidden">
          <img
            src={`http://localhost:5000${post.image_url}`}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Post Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {post.category && (
            <span className="inline-block px-3 py-1 text-sm font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 rounded-full mb-4">
              {post.category}
            </span>
          )}
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {post.title}
          </h1>
          <div className="flex items-center justify-between text-gray-600 dark:text-gray-400 mb-6">
            <div className="flex items-center space-x-4">
              <span>👤 {post.username}</span>
              <span>🕒 {new Date(post.created_at).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-4">
              <span>❤️ {post.like_count || 0}</span>
              <span>👁️ {post.view_count || 0}</span>
              {post.avg_rating && (
                <span>⭐ {parseFloat(post.avg_rating).toFixed(1)} ({post.rating_count || 0})</span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4 mb-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLike}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                liked
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              ❤️ Like
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleFavorite}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                favorited
                  ? 'bg-yellow-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              ⭐ Favorite
            </motion.button>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => handleRate(star)}
                  className={`text-2xl transition-transform hover:scale-110 ${
                    star <= rating ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                >
                  ⭐
                </button>
              ))}
            </div>
          </div>

          {/* Tags */}
          {post.tags && (
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.split(',').map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-sm bg-gray-100 dark:bg-gray-700 rounded-full"
                >
                  #{tag.trim()}
                </span>
              ))}
            </div>
          )}
        </motion.div>

        {/* Post Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg dark:prose-invert max-w-none mb-12"
        >
          <div
            className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap"
            dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
          />
        </motion.div>

        {/* Comments Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-bold mb-6">Comments ({comments.length})</h2>

          {/* Add Comment */}
          <form onSubmit={handleComment} className="mb-8">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={user ? "Add a comment..." : "Please login to comment"}
              className="input-field w-full h-24 mb-4"
              disabled={!user}
            />
            <button type="submit" className="btn-primary" disabled={!user || !comment.trim()}>
              Post Comment
            </button>
          </form>

          {/* Comments List */}
          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.comment_id} className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {comment.username || comment.user_cookie || 'Anonymous'}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{comment.content}</p>
              </div>
            ))}
            {comments.length === 0 && (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                No comments yet. Be the first to comment!
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Post;

