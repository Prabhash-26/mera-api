const express = require('express');
const router = express.Router();
const library = require('../models/Library');

router.post('/', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email)
    return res.status(400).json({ error: 'Name and email required' });

  const member = library.addMember(name, email);
  res.status(201).json(member);
});

router.get('/:id/books', (req, res) => {
  const result = library.getMemberBooks(req.params.id);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json(result.books);
});

router.post('/borrow', (req, res) => {
  const { memberId, bookId } = req.body;
  const result = library.borrowBook(memberId, bookId);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json({ message: 'Book borrowed successfully', data: result });
});

router.post('/return', (req, res) => {
  const { memberId, bookId } = req.body;
  const result = library.returnBook(memberId, bookId);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json({ message: 'Book returned successfully', data: result });
});

module.exports = router;