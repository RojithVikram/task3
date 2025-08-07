const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());
let books = [
    { id: 1, title: "The Alchemist", author: "Paulo Coelho"},
    { id: 2, title: "1984", author:"George Orwell"}
];


// Basic route to test if server is running
app.get('/', (req, res) => {
  res.send('Welcome to the Book API!');
});
// GET /books - returns all books
app.get('/books', (req, res) => {
  res.json(books);
});
// POST /books - add a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body;

  // Create a new book object
  const newBook = {
    id: books.length + 1, // simple way to assign ID
    title,
    author
  };

  books.push(newBook); // add to the array

  res.status(201).json(newBook); // send back new book with 201 Created
});
// PUT /books/:id - update a book by ID
app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id); // Get the ID from URL
  const { title, author } = req.body;     // Get updated fields

  // Find the book by ID
  const book = books.find(b => b.id === bookId);

  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }

  // Update the book's properties if provided
  if (title) book.title = title;
  if (author) book.author = author;

  res.json(book); // Send back updated book
});
// DELETE /books/:id - remove a book by ID
app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id); // Get ID from URL

  // Find the index of the book with the given ID
  const bookIndex = books.findIndex(b => b.id === bookId);

  // If book doesn't exist
  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }

  // Remove the book from the array
  const removedBook = books.splice(bookIndex, 1);

  res.json({ message: 'Book deleted', book: removedBook[0] });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
