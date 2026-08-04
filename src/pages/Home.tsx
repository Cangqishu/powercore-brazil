import { ArrowRight, Battery, Shield, Zap, TrendingUp, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { products } from '../data/products';
import { caseStudies } from '../data/cases';

export default function Home() {
  const techHighlights = [
    {
      icon: Zap,
      title: 'AI-Powered Smart BMS',
      description: 'Machine learning algorithms for precise state-of-charge estimation',
      value: '±1.5%',
      label: 'SOC Accuracy',
    },
    {
      icon: Shield,
      title: 'INMETRO Certified',
      description: 'Meets Brazilian and South American safety standards',
      value: 'INMETRO',
      label: 'Safety Certified',
    },
    {
      icon: TrendingUp,
      title: 'Active Cell Balancing',
      description: '90%+ efficiency extends battery lifespan significantly',
      value: '20%',
      label: 'Longer Lifespan',
    },
    {
      icon: Globe,
      title: 'Cloud Monitoring',
      description: 'Real-time remote diagnostics from anywhere in the world',
      value: '24/7',
      label: 'Monitoring',
    },
  ];

  return (
    <div className="min-h-screen bg-tech-dark">
      <Helmet>
        <title>PowerCore - Smart Energy Storage Systems | INMETRO Certified</title>
        <meta name="description" content="AI-powered lithium battery energy storage systems for homes and businesses. INMETRO certified. Smart BMS technology with real-time monitoring, predictive maintenance, and cloud-based control." />
        <meta name="keywords" content="lithium battery, energy storage, residential storage system, smart BMS, INMETRO, solar energy, power backup, AI battery management" />
        <meta property="og:title" content="PowerCore - Smart Energy Storage Systems | INMETRO Certified" />
        <meta property="og:description" content="AI-powered lithium battery energy storage systems for homes and businesses." />
        <meta property="og:type" content="website" />
      </Helmet>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-tech-darker via-tech-dark to-primary-950" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-tech-blue/10 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-tech-green/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-tech-blue/10 border border-tech-blue/30 rounded-full px-4 py-2 mb-6 animate-fade-in">
              <Battery className="w-4 h-4 text-tech-blue" />
              <span className="text-tech-blue text-sm font-medium">INMETRO & CE Certified</span>
            </div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight animate-slide-up">
              Smart Energy
              <br />
              <span className="bg-gradient-to-r from-tech-blue to-tech-green bg-clip-text text-transparent">
                Storage Systems
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              AI-powered Battery Management System with real-time monitoring, predictive maintenance, and cloud-based control.
              <br />
              <span className="text-white">Perfect for solar integration and backup power.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <Link to="/products" className="btn-primary inline-flex items-center justify-center gap-2">
                Explore Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/whitepaper" className="btn-secondary inline-flex items-center justify-center gap-2">
                Download Whitepaper
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-tech-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Our Products
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              INMETRO-certified lithium battery energy storage systems with smart BMS technology for residential and commercial applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 3).map((product) => (
              <Link key={product.id} to={`/products/${product.id}`} className="card-hover group">
                <div className="aspect-video rounded-lg overflow-hidden mb-6 bg-white/5">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    product.category === 'residential'
                      ? 'bg-tech-blue/10 text-tech-blue'
                      : 'bg-tech-green/10 text-tech-green'
                  }`}>
                    {product.category === 'residential' ? 'Residential' : 'Commercial'}
                  </span>
                  <span className="text-gray-500 text-sm">{product.model}</span>
                </div>
                <h3 className="font-semibold text-white text-lg mb-2 group-hover:text-tech-blue transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-tech-green font-bold text-xl">${product.price.toLocaleString()}</span>
                    <span className="text-gray-500 text-sm ml-2">starting</span>
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-tech-blue group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/products" className="btn-secondary inline-flex items-center gap-2">
              View All Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-b from-tech-dark to-tech-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Smart BMS Technology
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              AI-powered battery management system that monitors, protects, and optimizes your energy storage system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {techHighlights.map((highlight) => (
              <div key={highlight.title} className="card text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-tech-blue/20 to-tech-green/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <highlight.icon className="w-8 h-8 text-tech-blue" />
                </div>
                <h3 className="font-semibold text-white text-lg mb-2">{highlight.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{highlight.description}</p>
                <div className="border-t border-white/10 pt-4">
                  <span className="text-3xl font-bold text-tech-green">{highlight.value}</span>
                  <p className="text-gray-500 text-xs mt-1">{highlight.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-6">
                Real-Time Battery Monitoring
              </h3>
              <p className="text-gray-400 mb-6">
                Our cloud-based monitoring platform provides real-time visibility into your battery system. Track SOC, cell voltages, temperatures, and system health from anywhere in the world.
              </p>
              <ul className="space-y-3">
                {['Millivolt-level precision monitoring', '48-hour advance fault prediction', 'Machine learning anomaly detection', 'Mobile and web dashboard access'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-tech-green rounded-full" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/whitepaper" className="btn-primary inline-flex items-center gap-2 mt-6">
                Learn More
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-tech-blue/10 rounded-lg p-4">
                    <p className="text-gray-400 text-xs mb-1">SOC</p>
                    <p className="text-2xl font-bold text-tech-blue">78%</p>
                  </div>
                  <div className="bg-tech-green/10 rounded-lg p-4">
                    <p className="text-gray-400 text-xs mb-1">Health</p>
                    <p className="text-2xl font-bold text-tech-green">95%</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-gray-400 text-xs mb-1">Temperature</p>
                    <p className="text-2xl font-bold text-white">24°C</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-gray-400 text-xs mb-1">Cycles</p>
                    <p className="text-2xl font-bold text-white">2,340</p>
                  </div>
                </div>
                <div className="mt-4 h-24 bg-white/5 rounded-lg p-4">
                  <div className="flex items-end justify-between h-full gap-1">
                    {[65, 78, 82, 75, 80, 85, 90, 78, 82, 88, 92, 85].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-tech-blue to-tech-green rounded-t opacity-80 hover:opacity-100 transition-opacity"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-tech-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Customer Success Stories
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Real-world applications of our energy storage systems across South America and Africa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((caseItem) => (
              <div key={caseItem.id} className="card-hover">
                <div className="aspect-video rounded-lg overflow-hidden mb-6">
                  <img
                    src={caseItem.imageUrl}
                    alt={caseItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-tech-blue text-sm font-medium">{caseItem.location}</span>
                  <span className="text-gray-500">|</span>
                  <span className="text-gray-400 text-sm">{caseItem.industry}</span>
                </div>
                <h3 className="font-semibold text-white text-lg mb-3">{caseItem.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{caseItem.description}</p>
                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
                  {Object.entries(caseItem.stats).map(([key, value]) => (
                    <div key={key} className="text-center">
                      <p className="text-tech-green font-bold">{value}</p>
                      <p className="text-gray-500 text-xs">{key}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-tech-blue/20 via-tech-dark to-tech-green/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Take Control of Your Energy?
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Our smart energy storage systems provide reliable backup power, maximize solar savings, and give you total control over your energy consumption.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn-primary inline-flex items-center justify-center gap-2">
              Get a Free Quote
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/about" className="btn-secondary inline-flex items-center justify-center gap-2">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
