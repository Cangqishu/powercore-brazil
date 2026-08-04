import { Zap, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const footerLinks = {
    products: [
      { label: 'Home Energy Storage', path: '/products' },
      { label: 'Commercial Storage', path: '/products' },
      { label: 'Product Comparison', path: '/products' },
      { label: 'Technical Specs', path: '/products' },
    ],
    solutions: [
      { label: 'Solar + Storage', path: '/solutions' },
      { label: 'Backup Power', path: '/solutions' },
      { label: 'Peak Shaving', path: '/solutions' },
      { label: 'Off-Grid', path: '/solutions' },
    ],
    company: [
      { label: 'About Us', path: '/about' },
      { label: 'Blog', path: '/blog' },
      { label: 'Whitepaper', path: '/whitepaper' },
      { label: 'Contact', path: '/about' },
    ],
  };

  return (
    <footer className="bg-tech-darker border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-tech-blue to-tech-green rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-tech-dark" />
              </div>
              <span className="font-display text-xl font-bold text-white">PowerCore</span>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              Leading provider of smart lithium battery energy storage systems for African and South American homes and businesses. INMETRO certified, AI-powered BMS technology.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 text-tech-blue" />
                <span>contact@powercore.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 text-tech-blue" />
                <span>+1 (888) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <MapPin className="w-4 h-4 text-tech-blue" />
                <span>San Francisco, CA, USA</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-gray-400 hover:text-tech-blue transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Solutions</h4>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-gray-400 hover:text-tech-blue transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-gray-400 hover:text-tech-blue transition-colors text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 PowerCore. All rights reserved. INMETRO & CE Certified.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/legal/privacy" className="text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link to="/legal/terms" className="text-gray-500 hover:text-gray-300 transition-colors">Terms of Service</Link>
            <a href="mailto:contact@powercore.com" className="text-gray-500 hover:text-gray-300 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
