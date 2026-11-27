import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import FloatingSidebars from './components/FloatingSidebars';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Themes from './pages/Themes';
import Destinations from './pages/Destinations';
import Hotels from './pages/Hotels';
import TourOperators from './pages/TourOperators';
import Transport from './pages/Transport';
import Festivals from './pages/Festivals';
import Blogs from './pages/Blogs';
import Register from './pages/Register';
import Login from './pages/Login';

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function LoginPage() {
  const navigate = useNavigate();
  return <Login onClose={() => navigate('/')} inline />;
}

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <Router>
      <ScrollHandler />

      {/* Sticky Navbar */}
      <Navbar onOpenLogin={() => setLoginOpen(true)} />

      {/* Floating side navigation strips */}
      <FloatingSidebars />

      {/* Page Routes */}
      <main className="flex-1 min-w-0 w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/themes" element={<Themes />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/hotels" element={<Hotels />} />
          <Route path="/tour-operators" element={<TourOperators />} />
          <Route path="/transport" element={<Transport />} />
          <Route path="/festivals" element={<Festivals />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={
            <div className="min-h-[70vh] flex items-center justify-center px-4">
              <div className="text-center">
                <div className="text-7xl sm:text-8xl font-black text-slate-200">404</div>
                <p className="text-slate-500 text-sm mt-3">Page not found</p>
                <Link to="/" className="mt-6 inline-block text-sm font-bold text-[#e6513b] hover:underline">← Back to Home</Link>
              </div>
            </div>
          } />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Login / Register Modal (global) */}
      {loginOpen && <Login onClose={() => setLoginOpen(false)} />}
    </Router>
  );
}
