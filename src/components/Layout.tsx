import React from 'react';
import { motion } from 'motion/react';
import { Building2, Menu, X, Send } from 'lucide-react';

interface NavbarProps {
  onBookNow?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookNow }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-6 md:px-20 py-4 bg-[#0B1B2B] text-white sticky top-0 z-50 shadow-none">
      <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => window.location.href = '/'}>
        <div className="size-8 bg-[#2563EB] rounded flex items-center justify-center text-white shrink-0 overflow-hidden">
          <Building2 className="w-5 h-5" />
        </div>
        <h2 className="text-lg font-bold leading-tight tracking-tight uppercase">Rental Ready</h2>
      </div>
      
      {/* Desktop Nav */}
      <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
        <nav className="flex items-center gap-8">
          <a className="text-sm font-medium hover:text-[#2563EB] transition-colors" href="/#services">Services</a>
          <a className="text-sm font-medium hover:text-[#2563EB] transition-colors" href="/#how-it-works">How it Works</a>
          <a className="text-sm font-medium hover:text-[#2563EB] transition-colors" href="/#pricing">Pricing</a>
          <a className="text-sm font-medium hover:text-[#2563EB] transition-colors" href="/admin">Admin</a>
        </nav>
        <button 
          onClick={onBookNow}
          className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-md h-10 px-6 bg-[#2563EB] text-white text-sm font-bold hover:bg-blue-700 transition-all"
        >
          <span>Book Now</span>
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button 
        className="md:hidden text-white p-2"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#0B1B2B] border-b border-white/10 p-6 flex flex-col gap-6 md:hidden shadow-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-4">
            <a className="text-base font-bold" href="/#services" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a className="text-base font-bold" href="/#how-it-works" onClick={() => setIsMenuOpen(false)}>How it Works</a>
            <a className="text-base font-bold" href="/#pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <a className="text-base font-bold" href="/admin" onClick={() => setIsMenuOpen(false)}>Admin Dashboard</a>
          </nav>
          <button 
            onClick={() => {
              setIsMenuOpen(false);
              onBookNow?.();
            }}
            className="w-full bg-[#2563EB] text-white py-4 rounded-md font-bold"
          >
            Book Now
          </button>
        </div>
      )}
    </header>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F8FAFC] border-t border-slate-200 py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2 text-[#111827] shrink-0">
            <div className="size-8 bg-[#2563EB] rounded flex items-center justify-center text-white shrink-0 overflow-hidden">
              <Building2 className="w-5 h-5" />
            </div>
            <h2 className="text-base font-bold leading-tight uppercase">Rental Ready</h2>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed">The modern solution for property turnover. We make moving easy for everyone.</p>
        </div>
        <div>
          <h5 className="font-bold mb-6">Company</h5>
          <ul className="flex flex-col gap-4 text-sm text-slate-500">
            <li><a className="hover:text-blue-600 transition-colors" href="#">About Us</a></li>
            <li><a className="hover:text-blue-600 transition-colors" href="#">Careers</a></li>
            <li><a className="hover:text-blue-600 transition-colors" href="#">Press</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-6">Support</h5>
          <ul className="flex flex-col gap-4 text-sm text-slate-500">
            <li><a className="hover:text-blue-600 transition-colors" href="#">Help Center</a></li>
            <li><a className="hover:text-blue-600 transition-colors" href="#">Safety Protocols</a></li>
            <li><a className="hover:text-blue-600 transition-colors" href="#">Refund Policy</a></li>
          </ul>
        </div>
        <div>
          <h5 className="font-bold mb-6">Stay Updated</h5>
          <div className="flex flex-col gap-4">
            <div className="flex gap-2">
              <input className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-4 py-2 text-sm w-full outline-none focus:border-blue-600" placeholder="Your email" type="email"/>
              <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"><Send className="w-5 h-5" /></button>
            </div>
            <p className="text-xs text-slate-400">Join our newsletter for moving tips and special offers.</p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
        <p>© 2024 Rental Ready Services Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a className="hover:text-blue-600" href="#">Privacy Policy</a>
          <a className="hover:text-blue-600" href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};
