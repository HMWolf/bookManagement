import { useState, useEffect } from 'react';
import{ getBooks } from '../services/bookService'

function Books() {
  const [books, setBooks] = useState([]);
  useEffect(() => {
  getBooks().then(res => setBooks(res.data));
}, []);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [isbn, setIsbn] = useState("");
  const [pages, setPages] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("");
  const [editingId, setEditingId] = useState(null);

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.isbn.includes(searchTerm)
  );

  const addBook = () => {
    const newBook = {
      id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
      title,
      price: Number(price),
      isbn,
      pages: Number(pages) || 0,
      author,
      category,
      description: "Newly added book"
    };
    setBooks([...books, newBook]);
    clearForm();
    setShowForm(false);
  };

  const startEdit = (book) => {
    setEditingId(book.id);
    setTitle(book.title);
    setPrice(book.price);
    setIsbn(book.isbn);
    setPages(book.pages || "");
    setAuthor(book.author);
    setCategory(book.category);
    setShowForm(true);
  };

  const updateBook = () => {
    setBooks(books.map(book => 
      book.id === editingId 
        ? { ...book, title, price: Number(price), isbn, pages: Number(pages), author, category }
        : book
    ));
    clearForm();
    setShowForm(false);
  };

  const deleteBook = (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      setBooks(books.filter(book => book.id !== id));
    }
  };

  const clearForm = () => {
    setTitle("");
    setPrice("");
    setIsbn("");
    setPages("");
    setAuthor("");
    setCategory("");
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) updateBook();
    else addBook();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>📖 Books</h2>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); clearForm(); }}>
          {showForm ? "✕ Close" : "➕ Add Book"}
        </button>
      </div>

      <div className="search-bar-container">
        <input type="text" className="search-input" placeholder="🔍 Search by title, author, or ISBN..."
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        <span className="search-count">{filteredBooks.length} books</span>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>{editingId ? "✏️ Edit Book" : "➕ Add New Book"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input placeholder="Book Title *" value={title} onChange={e => setTitle(e.target.value)} required />
              <input placeholder="Author *" value={author} onChange={e => setAuthor(e.target.value)} required />
              <input placeholder="Price (₹) *" type="number" value={price} onChange={e => setPrice(e.target.value)} required />
              <input placeholder="Pages" type="number" value={pages} onChange={e => setPages(e.target.value)} />
              <input placeholder="ISBN *" value={isbn} onChange={e => setIsbn(e.target.value)} required />
              <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">{editingId ? "💾 Update Book" : "➕ Add Book"}</button>
              <button type="button" className="btn-secondary" onClick={() => { clearForm(); setShowForm(false); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr><th>ID</th><th>Title</th><th>Author</th><th>Price</th><th>Pages</th><th>ISBN</th><th>Category</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredBooks.length === 0 ? (
              <tr><td colSpan="8" className="empty-state"><div className="empty-content"><span className="empty-icon">📚</span><p>No books found</p><span className="empty-hint">Try adjusting your search or add a new book</span></div></td></tr>
            ) : (
              filteredBooks.map(book => (
                <tr key={book.id}>
                  <td className="col-id">#{book.id}</td>
                  <td className="col-title">{book.title}</td>
                  <td>{book.author}</td>
                  <td className="col-price">₹{book.price}</td>
                  <td>{book.pages || "-"}</td>
                  <td className="col-isbn">{book.isbn}</td>
                  <td><span className="badge">{book.category}</span></td>
                  <td className="col-actions">
                    <button className="btn-icon edit" onClick={() => startEdit(book)} title="Edit">✏️</button>
                    <button className="btn-icon delete" onClick={() => deleteBook(book.id)} title="Delete">🗑️</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Books;