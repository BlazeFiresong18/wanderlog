const express = require('express');
const router = express.Router();
const { verifyToken } = require('./auth');
const {
  createPost,
  getAllPosts,
  getPostById,
  likePost,
  viewPost,
  ratePost,
  favoritePost,
  getComments,
  addComment,
  getUserLikedPosts,
  getUserFavoritedPosts,
  getUserRatedPosts,
} = require('../models/postModel');

// Get all posts
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    const posts = await getAllPosts(category, search);
    res.json(posts);
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get single post
router.get('/:id', async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const post = await getPostById(postId);

    if (!post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    res.json(post);
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new post (requires authentication)
router.post('/add', verifyToken, async (req, res) => {
  try {
    const { title, content, image_url, category, tags } = req.body;
    const userId = req.user.userId;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    const postId = await createPost(userId, title, content, image_url || null, category || null, tags || null);
    const post = await getPostById(postId);

    res.status(201).json({
      message: 'Post created successfully',
      post,
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ 
      error: error.message || 'Internal server error',
      details: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
});

// Like post
router.post('/:id/like', async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const userId = req.user?.userId || null;
    let userCookie = req.cookies?.userCookie || req.body.userCookie || req.headers['user-cookie'] || null;

    if (!userId && !userCookie) {
      // Generate a temporary cookie for anonymous users
      userCookie = 'anon_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      res.cookie('userCookie', userCookie, { maxAge: 365 * 24 * 60 * 60 * 1000 });
    }

    const success = await likePost(postId, userId, userCookie);
    const post = await getPostById(postId);

    res.json({
      message: success ? 'Post liked' : 'Post already liked',
      post,
    });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// View post
router.post('/:id/view', async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    let userCookie = req.cookies?.userCookie || req.body.userCookie || req.headers['user-cookie'];

    if (!userCookie) {
      // Generate a temporary cookie for anonymous users
      userCookie = 'anon_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      res.cookie('userCookie', userCookie, { maxAge: 365 * 24 * 60 * 60 * 1000 });
    }

    await viewPost(postId, userCookie);
    res.json({ message: 'View recorded' });
  } catch (error) {
    console.error('View post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Rate post
router.post('/:id/rate', async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const { rating_value } = req.body;
    const userId = req.user?.userId || null;
    let userCookie = req.cookies?.userCookie || req.body.userCookie || req.headers['user-cookie'] || null;

    if (!rating_value || rating_value < 1 || rating_value > 5) {
      return res.status(400).json({ error: 'Rating must be between 1 and 5' });
    }

    if (!userId && !userCookie) {
      // Generate a temporary cookie for anonymous users
      userCookie = 'anon_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      res.cookie('userCookie', userCookie, { maxAge: 365 * 24 * 60 * 60 * 1000 });
    }

    await ratePost(postId, userId, userCookie, rating_value);
    const post = await getPostById(postId);

    res.json({
      message: 'Rating submitted',
      post,
    });
  } catch (error) {
    console.error('Rate post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Favorite post
router.post('/:id/favorite', async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const userId = req.user?.userId || null;
    let userCookie = req.cookies?.userCookie || req.body.userCookie || req.headers['user-cookie'] || null;

    if (!userId && !userCookie) {
      // Generate a temporary cookie for anonymous users
      userCookie = 'anon_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      res.cookie('userCookie', userCookie, { maxAge: 365 * 24 * 60 * 60 * 1000 });
    }

    const isFavorited = await favoritePost(postId, userId, userCookie);
    const post = await getPostById(postId);

    res.json({
      message: isFavorited ? 'Post favorited' : 'Post unfavorited',
      post,
    });
  } catch (error) {
    console.error('Favorite post error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get comments
router.get('/:id/comments', async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const comments = await getComments(postId);
    res.json(comments);
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add comment
router.post('/:id/comment', verifyToken, async (req, res) => {
  try {
    const postId = parseInt(req.params.id);
    const { content } = req.body;
    const userId = req.user.userId;
    const username = req.user.username;

    if (!content) {
      return res.status(400).json({ error: 'Comment content is required' });
    }

    const commentId = await addComment(postId, userId, username, content);
    const comments = await getComments(postId);

    res.status(201).json({
      message: 'Comment added',
      comments,
    });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get user dashboard data
router.get('/dashboard/liked', verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const posts = await getUserLikedPosts(userId);
    res.json(posts);
  } catch (error) {
    console.error('Get liked posts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/dashboard/favorited', verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const posts = await getUserFavoritedPosts(userId);
    res.json(posts);
  } catch (error) {
    console.error('Get favorited posts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/dashboard/rated', verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    const posts = await getUserRatedPosts(userId);
    res.json(posts);
  } catch (error) {
    console.error('Get rated posts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

