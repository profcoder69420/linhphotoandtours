import { Camera, Instagram, Facebook, Mail } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Camera className="size-8 text-amber-500" />
              <span className="text-xl font-semibold text-white">LinhPhoto&Tours</span>
            </div>
            <p className="text-sm mb-4">
              Explore the beauty of Vancouver and Calgary with personalized tours and professional photography experiences. Create unforgettable memories with stunning images to cherish forever.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Instagram className="size-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Facebook className="size-5" />
              </a>
              <a href="#" className="hover:text-amber-500 transition-colors">
                <Mail className="size-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Tours</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/tours/vancouver" className="hover:text-amber-500 transition-colors">Vancouver Tours</Link></li>
              <li><Link to="/tours/calgary" className="hover:text-amber-500 transition-colors">Calgary Tours</Link></li>
              <li><Link to="/gallery" className="hover:text-amber-500 transition-colors">Gallery</Link></li>
              <li><Link to="/stories" className="hover:text-amber-500 transition-colors">Stories</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Vancouver, BC</li>
              <li>Calgary, AB</li>
              <li>info@canadianlenstours.com</li>
              <li><Link to="/contact" className="hover:text-amber-500 transition-colors">Get in Touch</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} LinhPhoto&Tours. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
