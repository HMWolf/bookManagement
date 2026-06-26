import { useState, useEffect } from 'react';
import{ getCategories} from '../services/categoryService'

function Categories() {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
  getCategories().then(res => setCategories(res.data));
}, []);
  const [searchTerm, setSearchTerm] = useState("");
  const [showForm, setShowForm] = useState(false);
  
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (cat.description && cat.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const addCategory = () => {
    const newCategory = {
      id: categories.length > 0 ? Math.max(...categories.map(c => c.id)) + 1 : 1,
      name,
      description
    };
    setCategories([...categories, newCategory]);
    clearForm();
    setShowForm(false);
  };

  const startEdit = (cat) => {
    setEditingId(cat.id);
    setName(cat.name);
    setDescription(cat.description || "");
    setShowForm(true);
  };

  const updateCategory = () => {
    setCategories(categories.map(cat => 
      cat.id === editingId ? { ...cat, name, description } : cat
    ));
    clearForm();
    setShowForm(false);
  };

  const deleteCategory = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      setCategories(categories.filter(cat => cat.id !== id));
    }
  };

  const clearForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) updateCategory();
    else addCategory();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>🏷️ Categories</h2>
        <button className="btn-primary" onClick={() => { setShowForm(!showForm); clearForm(); }}>
          {showForm ? "✕ Close" : "➕ Add Category"}
        </button>
      </div>

      <div className="search-bar-container">
        <input type="text" className="search-input" placeholder="🔍 Search by name..."
          value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        <span className="search-count">{filteredCategories.length} categories</span>
      </div>

      {showForm && (
        <div className="form-card">
          <h3>{editingId ? "✏️ Edit Category" : "➕ Add New Category"}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <input placeholder="Category Name *" value={name} onChange={e => setName(e.target.value)} required />
              <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-primary">{editingId ? "💾 Update Category" : "➕ Add Category"}</button>
              <button type="button" className="btn-secondary" onClick={() => { clearForm(); setShowForm(false); }}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr><th>ID</th><th>Name</th><th>Description</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredCategories.length === 0 ? (
              <tr><td colSpan="4" className="empty-state"><div className="empty-content"><span className="empty-icon">🏷️</span><p>No categories found</p><span className="empty-hint">Try adjusting your search or add a new category</span></div></td></tr>
            ) : (
              filteredCategories.map(cat => (
                <tr key={cat.id}>
                  <td className="col-id">#{cat.id}</td>
                  <td className="col-title">{cat.name}</td>
                  <td className="col-isbn">{cat.description || "-"}</td>
                  <td className="col-actions">
                    <button className="btn-icon edit" onClick={() => startEdit(cat)} title="Edit">✏️</button>
                    <button className="btn-icon delete" onClick={() => deleteCategory(cat.id)} title="Delete">🗑️</button>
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

export default Categories