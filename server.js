const express = require('express');
const app = express();

app.use(express.json());

// Serve static files from 'public' folder
app.use(express.static('public'));

// Book data in memory
let books = [];
let idCounter = 1;

// GET all books
app.get('/books', (req, res) => {
  res.json(books);
});

// POST add new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  const newBook = { id: idCounter++, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

// DELETE book by id
app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);
  books = books.filter(book => book.id !== id);
  res.sendStatus(204);
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
