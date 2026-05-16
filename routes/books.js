const express = require('express');
const router = express.Router();
const library = require('../models/Library');

router.post('/', (req, res) => {
  const { title, author, genre, totalCopies } = req.body;
  if (!title || !author || !genre || !totalCopies)
    return res.status(400).json({ error: 'All fields required' });

  const book = library.addBook(title, author, genre, totalCopies);
  res.status(201).json(book);
});

router.get('/', (req, res) => {
  res.json(library.getAllBooks());
});

router.get('/recommendations/:memberId', (req, res) => {
  const result = library.getRecommendations(req.params.memberId);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json(result.recommendations);
});

module.exports = router;
