const express = require('express');
const app = express();

app.use(express.json());

const bookRoutes = require('./routes/books');
const memberRoutes = require('./routes/members');

app.use('/books', bookRoutes);
app.use('/members', memberRoutes);

const library = require('./models/Library');

app.post('/borrow', (req, res) => {
  const { memberId, bookId } = req.body;
  const result = library.borrowBook(memberId, bookId);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json({ message: 'Book borrowed successfully', data: result });
});

app.post('/return', (req, res) => {
  const { memberId, bookId } = req.body;
  const result = library.returnBook(memberId, bookId);
  if (result.error) return res.status(result.status).json({ error: result.error });
  res.json({ message: 'Book returned successfully', data: result });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Library API running on port ${PORT}`));