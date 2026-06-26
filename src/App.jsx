import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Books from './pages/Books';
import Authors from './pages/authors';
import Categories from './pages/categories';
import './App.css';

function HomePage() {
  return (
    <div className="home-container">
            <h2> 📚Welcome to Book Management 📚 </h2>
      <p className="subtitle">Manage your library efficiently</p>
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📖</span>
          <span className="stat-number"></span>
          <span className="stat-label">Total Books</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">✍️</span>
          <span className="stat-number"></span>
          <span className="stat-label">Authors</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🏷️</span>
          <span className="stat-number"></span>
          <span className="stat-label">Categories</span>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <aside className="sidebar">
          <div className="sidebar-header">
            <span className="logo-icon">📚</span>
            <h1>Book Manager</h1>
          </div>
          <nav className="sidebar-nav">
            <NavLink to="/" end><span>🏠</span> Dashboard</NavLink>
            <NavLink to="/books"><span>📖</span> Books</NavLink>
            <NavLink to="/authors"><span>✍️</span> Authors</NavLink>
            <NavLink to="/categories"><span>🏷️</span> Categories</NavLink>
          </nav>
          <div className="sidebar-footer"><p>v1.0</p></div>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books" element={<Books />} />
            <Route path="/authors" element={<Authors />} />
            <Route path="/categories" element={<Categories />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;