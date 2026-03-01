import React, { useState, useEffect } from 'react';
import { Navbar, Footer } from './components/Layout';
import { LandingPage } from './components/LandingPage';
import { BookingPage } from './components/BookingPage';
import { AdminDashboard } from './components/AdminDashboard';

export default function App() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigate = (to: string) => {
    window.history.pushState({}, '', to);
    setPath(to);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <Navbar onBookNow={() => navigate('/book')} />
      
      <main className="flex-1">
        {path === '/' && <LandingPage />}
        {path === '/book' && <BookingPage />}
        {path === '/admin' && <AdminDashboard />}
      </main>

      <Footer />
    </div>
  );
}
