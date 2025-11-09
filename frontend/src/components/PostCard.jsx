import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const PostCard = ({ post }) => {
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffInSeconds = Math.floor((now - date) / 1000);
      
      if (diffInSeconds < 60) return 'just now';
      if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
      if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
      if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
      return date.toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="card group cursor-pointer"
    >
      <Link to={`/post/${post.post_id}`}>
        {post.image_url && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={`http://localhost:5000${post.image_url}`}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        )}
        <div className="p-6">
          {post.category && (
            <span className="inline-block px-3 py-1 text-xs font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 rounded-full mb-3">
              {post.category}
            </span>
          )}
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {post.title}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
            {post.content.replace(/<[^>]*>/g, '').substring(0, 150)}...
          </p>
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-4">
              <span>👤 {post.username}</span>
              <span>🕒 {formatDate(post.created_at)}</span>
            </div>
            <div className="flex items-center space-x-4">
              {post.like_count > 0 && <span>❤️ {post.like_count}</span>}
              {post.view_count > 0 && <span>👁️ {post.view_count}</span>}
              {post.avg_rating && (
                <span>⭐ {parseFloat(post.avg_rating).toFixed(1)}</span>
              )}
            </div>
          </div>
          {post.tags && (
            <div className="mt-4 flex flex-wrap gap-2">
              {post.tags.split(',').slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 rounded"
                >
                  #{tag.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
};

export default PostCard;
