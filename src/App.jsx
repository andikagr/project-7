import { useState } from 'react';
import './index.css';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary pb-12 font-sans selection:bg-accent-primary selection:text-black">
      <header className="sticky top-0 z-50 p-4 mb-8 bg-bg-primary/80 backdrop-blur-lg border-b border-white/5">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold cursor-pointer group">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-primary to-accent-secondary group-hover:opacity-80 transition-opacity">Market</span>
            <span className="text-white">Tracker</span>
          </h1>
          <nav className="hidden md:flex gap-8 text-sm font-semibold text-text-secondary">
            <a href="#" className="hover:text-accent-primary transition-colors">Dashboard</a>
            <a href="#" className="hover:text-accent-primary transition-colors">Portfolio</a>
            <a href="#" className="hover:text-accent-primary transition-colors">News</a>
            <button className="bg-gradient-to-r from-accent-primary to-accent-tertiary text-white px-5 py-2 rounded-lg hover:opacity-90 transition-opacity transform active:scale-95 shadow-lg shadow-accent-primary/20">
              Connect Wallet
            </button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4">
        <Dashboard />
      </main>

      <footer className="py-12 text-center text-text-secondary text-sm mt-12 border-t border-white/5">
        <p className="opacity-60">&copy; {new Date().getFullYear()} MarketTracker. Powered by CoinGecko.</p>
      </footer>
    </div>
  );
}

export default App;
