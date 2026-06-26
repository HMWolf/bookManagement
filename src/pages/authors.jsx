import { useState, useEffect } from 'react';
import {getAuthors,addAuthor,deleteAuthor} from'../services/authorService';

function Authors() {
  const [authors, setAuthors] = useState([]);
  useEffect(() => {
  getAuthors().then(res => setAuthors(res.data));
}, []);

  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [bio, setBio] = useState("");
  const [editingId, setEditingId] = useState(null);

  const filteredAuthors = authors.filter(author =>
    author.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    author.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addAuthor = () => {
    const newAuthor = {
      id: authors.length > 0 ? Math.max(...authors.map(a => a.id)) + 1 : 1,
      name,
      email,
      number,
      bio
    };
    setAuthors([...authors, newAuthor]);
    clearForm();
    setShowForm(false);
  };

  const startEdit = (author) => {
    setEditingId(author.id);
    setName(author.name);
    setEmail(author.email);
    setNumber(author.number || "");
    setBio(author.bio || "");
    setShowForm(true);
  };

  const updateAuthor = () => {
    setAuthors(authors.map(author => 
      author.id === editingId ? { ...author, name, email, number, bio } : author
    ));
    clearForm();
    setShowForm(false);
  };

  const deleteAuthor = (id) => {
    if (window.confirm("Are you sure you want to delete this author?")) {
      setAuthors(authors.filter(author => author.id !== id));
    }
  };

  const clearForm = () => {
    setName("");
    setEmail("");
    setNumber("");
    setBio("");
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) updateAuthor();
    else addAuthor();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>✍️ Authors</h2>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); clearForm(); }}>
          {showForm ? "✕ Close" : "➕ Add Author"}
        </button>
      </div>

      <div className="search-bar-container">
        <input type="text" className="search-input" placeholder="🔍 Search by name or email..."
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        <span className="search-count">{filteredAuthors.length} authors</span>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>{editingId ? "✏️ Edit Author" : "➕ Add New Author"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input placeholder="Author Name *" value={name} onChange={e => setName(e.target.value)} required />
              <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
              <input placeholder="Contact Number" value={number} onChange={e => setNumber(e.target.value)} />
              <input placeholder="Bio / Description" value={bio} onChange={e => setBio(e.target.value)} />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">{editingId ? "💾 Update Author" : "➕ Add Author"}</button>
              <button type="button" className="btn-secondary" onClick={() => { clearForm(); setShowForm(false); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Contact</th><th>Bio</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredAuthors.length === 0 ? (
              <tr><td colSpan="6" className="empty-state"><div className="empty-content"><span className="empty-icon">✍️</span><p>No authors found</p><span className="empty-hint">Try adjusting your search or add a new author</span></div></td></tr>
            ) : (
              filteredAuthors.map(author => (
                <tr key={author.id}>
                  <td className="col-id">#{author.id}</td>
                  <td className="col-title">{author.name}</td>
                  <td>{author.email || "-"}</td>
                  <td>{author.number || "-"}</td>
                  <td className="col-isbn">{author.bio || "-"}</td>
                  <td className="col-actions">
                    <button className="btn-icon edit" onClick={() => startEdit(author)} title="Edit">✏️</button>
                    <button className="btn-icon delete" onClick={() => deleteAuthor(author.id)} title="Delete">🗑️</button>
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

export default Authors;