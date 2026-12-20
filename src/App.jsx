import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DoomBackground from './components/DoomBackground';
import Home from './pages/Home';

function RouteScrollHandler() {
  useEffect(() => {
    // Disable browser automatic scroll restoration on reload
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Force instant scroll to top on page reload / initial load
    window.scrollTo(0, 0);

    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  return null;
}

export function App() {
  return (
    <Router>
      <RouteScrollHandler />
      <div className="relative flex flex-col min-h-screen bg-[#050806] text-slate-200 font-sans selection:bg-emerald-500 selection:text-emerald-950 overflow-x-clip">
        <DoomBackground />
        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;
