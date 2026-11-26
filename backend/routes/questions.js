const express = require('express');
const router = express.Router();
const { requireAdminAuth } = require('../middleware/adminAuth');

// In-memory questions store with demonstration samples
let questions = [
  {
    id: 1,
    name: 'Suresh Gowda',
    village: 'Maddur',
    district: 'Mandya',
    crop: 'Rice',
    category: 'Pest Management',
    question: 'How do I control yellow stem borer in paddy without chemical spray?',
    contact: '98451xxxxx',
    status: 'Answered',
    answer: 'Install 8 pheromone traps per hectare and release Trichogramma japonicum egg parasitoids.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 2,
    name: 'Manjunatha K',
    village: 'Kadur',
    district: 'Chikkamagaluru',
    crop: 'Ragi',
    category: 'Organic Farming',
    question: 'What is the correct ratio of cow dung and urine for Jeevamrutha preparation?',
    contact: '99002xxxxx',
    status: 'Pending',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

// GET all questions (Admin-only: contains farmer names & contacts)
router.get('/', requireAdminAuth, (req, res) => {
  res.json({ success: true, count: questions.length, data: questions });
});

// POST a new question (Farmer)
router.post('/', (req, res) => {
  const { name, village, district, crop, category, question, contact } = req.body;
  if (!name || !question) {
    return res.status(400).json({ success: false, message: 'Farmer name and question are required' });
  }

  const newQuestion = {
    id: Date.now(),
    name,
    village: village || 'Not specified',
    district: district || 'Karnataka',
    crop: crop || 'General',
    category: category || 'General Inquiry',
    question,
    contact: contact || '',
    status: 'Pending',
    createdAt: new Date().toISOString()
  };

  questions.unshift(newQuestion);
  res.status(201).json({ success: true, message: 'Question submitted successfully to agriculture experts', data: newQuestion });
});

// DELETE a question (Admin-only)
router.delete('/:id', requireAdminAuth, (req, res) => {
  const id = parseInt(req.params.id);
  questions = questions.filter(q => q.id !== id);
  res.json({ success: true, message: 'Question deleted successfully' });
});

// PATCH question status (Admin-only answer/update)
router.patch('/:id', requireAdminAuth, (req, res) => {
  const id = parseInt(req.params.id);
  const { status, answer } = req.body;
  const q = questions.find(item => item.id === id);
  if (!q) {
    return res.status(404).json({ success: false, message: 'Question not found' });
  }
  if (status) q.status = status;
  if (answer) q.answer = answer;
  res.json({ success: true, message: 'Question updated successfully', data: q });
});

module.exports = router;

