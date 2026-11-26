const express = require('express');
const router = express.Router();
let articles = require('../data/articles');
const { requireAdminAuth } = require('../middleware/adminAuth');

// GET all articles
router.get('/', (req, res) => {
  res.json({ success: true, count: articles.length, data: articles });
});

// GET single article
router.get('/:id', (req, res) => {
  const article = articles.find(a => a.id === parseInt(req.params.id));
  if (!article) {
    return res.status(404).json({ success: false, message: 'Article not found' });
  }
  res.json({ success: true, data: article });
});

// POST new article (Admin-only)
router.post('/', requireAdminAuth, (req, res) => {
  const { title, category, readTime, summary, content } = req.body;
  if (!title) {
    return res.status(400).json({ success: false, message: 'Article title is required' });
  }
  const newArticle = {
    id: Date.now(),
    title: typeof title === 'string' ? { en: title, kn: title } : title,
    category: category || 'General',
    readTime: readTime || '4 min read',
    summary: typeof summary === 'string' ? { en: summary, kn: summary } : (summary || { en: '', kn: '' }),
    content: typeof content === 'string' ? { en: content, kn: content } : (content || { en: '', kn: '' })
  };
  articles.unshift(newArticle);
  res.status(201).json({ success: true, message: 'Article created successfully', data: newArticle });
});

// DELETE article (Admin-only)
router.delete('/:id', requireAdminAuth, (req, res) => {
  const id = parseInt(req.params.id);
  articles = articles.filter(a => a.id !== id);
  res.json({ success: true, message: 'Article deleted successfully' });
});

module.exports = router;

