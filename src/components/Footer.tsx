import { Scissors, Instagram, Facebook, Twitter, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-darker border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <Scissors className="text-accent w-6 h-6" />
            <span className="text-2xl font-serif tracking-widest uppercase">Vantage</span>
          </div>
          <p className="text-white/50 text-sm leading-relaxed mb-6">
            Redefining the art of grooming with precision, style, and sophistication. Experience the ultimate luxury hair care.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-dark transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-dark transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-accent hover:text-dark transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-accent uppercase tracking-widest text-sm font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="text-white/50 hover:text-white transition-colors text-sm">Home</Link></li>
            <li><Link to="/services" className="text-white/50 hover:text-white transition-colors text-sm">Services</Link></li>
            <li><Link to="/gallery" className="text-white/50 hover:text-white transition-colors text-sm">Gallery</Link></li>
            <li><Link to="/about" className="text-white/50 hover:text-white transition-colors text-sm">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-accent uppercase tracking-widest text-sm font-bold mb-6">Opening Hours</h4>
          <ul className="space-y-4 text-sm text-white/50">
            <li className="flex justify-between"><span>Mon - Fri</span> <span>9:00 - 20:00</span></li>
            <li className="flex justify-between"><span>Saturday</span> <span>10:00 - 18:00</span></li>
            <li className="flex justify-between"><span>Sunday</span> <span>Closed</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-accent uppercase tracking-widest text-sm font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-sm text-white/50">
            <li>Railway okpara avenue Enugu</li>
            <li>Enugu state</li>
            <li>07088115755</li>
            <li>Ezemannamdi1@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4">
        <p className="text-white/30 text-xs uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Vantage Hair Studio. All rights reserved.
        </p>
        <a 
          href="https://wa.me/09131397313" 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-2 text-accent hover:text-white transition-colors text-xs uppercase tracking-widest font-bold"
        >
          <Phone size={14} />
          Chat on WhatsApp
        </a>
      </div>
    </footer>
  );
}
