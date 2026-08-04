import { ArrowRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-tech-dark pt-16 flex items-center justify-center">
      <Helmet>
        <title>404 - Page Not Found | PowerCore</title>
        <meta name="description" content="The page you're looking for doesn't exist. Return to our homepage or explore our products." />
      </Helmet>
      <div className="text-center max-w-2xl mx-auto px-4">
        <div className="w-24 h-24 bg-tech-blue/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <span className="text-5xl font-bold text-tech-blue">404</span>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-400 mb-8">
          The page you're looking for doesn't exist. It may have been moved or deleted.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/" className="btn-primary inline-flex items-center justify-center gap-2">
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          <Link to="/products" className="btn-secondary inline-flex items-center justify-center gap-2">
            Browse Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
