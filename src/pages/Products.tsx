import { useState } from 'react';
import { Battery, ArrowRight, Filter, Shield, Zap, Thermometer, Weight, CheckCircle, AlertCircle, Loader2, ShoppingCart } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { products, getProductById, type Product } from '../data/products';
import { submitQuote, type QuoteData } from '../lib/quote';
import { useCartStore } from '@/stores/cart';

function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/products/${product.id}`} className="card-hover group">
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
  );
}

type QuoteFormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  country: string;
  quantity: string;
  message: string;
};

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

const initialForm: QuoteFormState = {
  name: '',
  email: '',
  company: '',
  phone: '',
  country: '',
  quantity: '',
  message: '',
};

export default function Products() {
  const { id } = useParams<{ id: string }>();
  const [category, setCategory] = useState<'all' | 'residential' | 'commercial'>('all');
  const selectedProduct = id ? getProductById(id) : null;
  const { addItem } = useCartStore();

  const [quoteForm, setQuoteForm] = useState<QuoteFormState>(initialForm);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleQuoteChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setQuoteForm({ ...quoteForm, [e.target.name]: e.target.value });
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('loading');
    setErrorMsg('');

    const payload: QuoteData = {
      name: quoteForm.name,
      email: quoteForm.email,
      company: quoteForm.company || undefined,
      phone: quoteForm.phone || undefined,
      country: quoteForm.country,
      quantity: quoteForm.quantity ? parseInt(quoteForm.quantity, 10) : undefined,
      message: quoteForm.message || undefined,
      source: 'product_quote',
      product_id: selectedProduct?.id,
      product_model: selectedProduct?.model,
      product_type: selectedProduct?.category,
      capacity: selectedProduct?.capacity,
    };

    const result = await submitQuote(payload);

    if (!result.success) {
      setSubmitStatus('error');
      setErrorMsg(result.error || '提交失败，请稍后重试。');
    } else {
      setSubmitStatus('success');
      setQuoteForm(initialForm);
    }
  };

  if (selectedProduct) {
    const productJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: selectedProduct.name,
      model: selectedProduct.model,
      description: selectedProduct.description,
      image: selectedProduct.imageUrl,
      brand: {
        '@type': 'Brand',
        name: 'PowerCore',
      },
      category: selectedProduct.category === 'residential' ? 'Residential Energy Storage' : 'Commercial Energy Storage',
      offers: {
        '@type': 'Offer',
        price: selectedProduct.price,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        seller: {
          '@type': 'Organization',
          name: 'PowerCore',
        },
      },
    };

    return (
      <div className="min-h-screen bg-tech-dark pt-16">
        <Helmet>
          <title>{selectedProduct.name} | PowerCore Energy Storage</title>
          <meta name="description" content={selectedProduct.description} />
          <meta name="keywords" content={`${selectedProduct.model}, ${selectedProduct.capacity}, lithium battery, energy storage, ${selectedProduct.certifications.join(', ')}`} />
          <meta property="og:title" content={selectedProduct.name} />
          <meta property="og:description" content={selectedProduct.description} />
          <meta property="og:type" content="product" />
          <meta property="og:image" content={selectedProduct.imageUrl} />
          <meta property="og:url" content={`https://dulizhan-kappa.vercel.app/products/${selectedProduct.id}`} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={selectedProduct.name} />
          <meta name="twitter:description" content={selectedProduct.description} />
          <meta name="twitter:image" content={selectedProduct.imageUrl} />
          <link rel="canonical" href={`https://dulizhan-kappa.vercel.app/products/${selectedProduct.id}`} />
          <script type="application/ld+json">{JSON.stringify(productJsonLd)}</script>
        </Helmet>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link to="/products" className="flex items-center gap-2 text-tech-blue hover:text-tech-green transition-colors mb-8">
            <ArrowRight className="w-4 h-4 rotate-180" />
            <span>Back to Products</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="aspect-video rounded-2xl overflow-hidden bg-white/5 mb-6">
                <img
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.certifications.map((cert) => (
                  <span key={cert} className="px-3 py-1 bg-tech-blue/10 text-tech-blue text-xs font-medium rounded-full">
                    {cert}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  selectedProduct.category === 'residential'
                    ? 'bg-tech-blue/10 text-tech-blue'
                    : 'bg-tech-green/10 text-tech-green'
                }`}>
                  {selectedProduct.category === 'residential' ? 'Residential' : 'Commercial'}
                </span>
                <span className="text-gray-500">{selectedProduct.model}</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
                {selectedProduct.name}
              </h1>
              <p className="text-gray-400 mb-6">{selectedProduct.description}</p>
              <p className="text-tech-green font-bold text-3xl mb-8">${selectedProduct.price.toLocaleString()} <span className="text-gray-500 font-normal text-lg">starting</span></p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <Battery className="w-6 h-6 text-tech-blue mx-auto mb-2" />
                  <p className="text-white font-semibold">{selectedProduct.capacity}</p>
                  <p className="text-gray-500 text-xs">Capacity</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <Zap className="w-6 h-6 text-tech-blue mx-auto mb-2" />
                  <p className="text-white font-semibold">{selectedProduct.maxOutput}</p>
                  <p className="text-gray-500 text-xs">Max Output</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <Thermometer className="w-6 h-6 text-tech-blue mx-auto mb-2" />
                  <p className="text-white font-semibold">{selectedProduct.cycleLife}+</p>
                  <p className="text-gray-500 text-xs">Cycles</p>
                </div>
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <Weight className="w-6 h-6 text-tech-blue mx-auto mb-2" />
                  <p className="text-white font-semibold">{selectedProduct.weight}kg</p>
                  <p className="text-gray-500 text-xs">Weight</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    addItem({
                      id: selectedProduct.id,
                      name: selectedProduct.name,
                      model: selectedProduct.model,
                      price: selectedProduct.price,
                      imageUrl: selectedProduct.imageUrl,
                      capacity: selectedProduct.capacity,
                      category: selectedProduct.category,
                    });
                  }}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <a href="#quote" className="btn-secondary flex-1 text-center">
                  Request Quote
                </a>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-white mb-6">Technical Specifications</h2>
            <div className="card">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {Object.entries(selectedProduct.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
                    <span className="text-gray-400">{key}</span>
                    <span className="text-white font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="font-display text-2xl font-bold text-white mb-6">Smart BMS Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'AI SOC Estimation', desc: '±1.5% accuracy using LSTM neural networks' },
                { title: 'Active Cell Balancing', desc: '90%+ efficiency, extends battery life 20%' },
                { title: 'Predictive Maintenance', desc: '48-hour advance fault warning' },
                { title: 'Cloud Monitoring', desc: 'Real-time remote diagnostics from anywhere' },
              ].map((feature) => (
                <div key={feature.title} className="card text-center">
                  <Shield className="w-8 h-8 text-tech-blue mx-auto mb-3" />
                  <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div id="quote" className="mt-16">
            <h2 className="font-display text-2xl font-bold text-white mb-6">Request a Quote</h2>
            <div className="card">
              {submitStatus === 'success' ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-tech-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-tech-green" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">Request Received!</h3>
                  <p className="text-gray-400 mb-2">
                    Thank you for your interest in {selectedProduct.model}. Our team will contact you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitStatus('idle')}
                    className="text-tech-blue hover:text-tech-green transition-colors text-sm font-medium"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuoteSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={quoteForm.name}
                        onChange={handleQuoteChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                        placeholder="Your name"
                        required
                        disabled={submitStatus === 'loading'}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={quoteForm.email}
                        onChange={handleQuoteChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                        placeholder="your@email.com"
                        required
                        disabled={submitStatus === 'loading'}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={quoteForm.company}
                        onChange={handleQuoteChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                        placeholder="Company name"
                        disabled={submitStatus === 'loading'}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={quoteForm.phone}
                        onChange={handleQuoteChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                        placeholder="+1 (555) 000-0000"
                        disabled={submitStatus === 'loading'}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Country *</label>
                      <select
                        name="country"
                        value={quoteForm.country}
                        onChange={handleQuoteChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-tech-blue focus:outline-none transition-colors"
                        required
                        disabled={submitStatus === 'loading'}
                      >
                        <option value="" className="bg-tech-dark">Select country</option>
                        <option value="BR" className="bg-tech-dark">Brazil</option>
                        <option value="US" className="bg-tech-dark">United States</option>
                        <option value="CA" className="bg-tech-dark">Canada</option>
                        <option value="MX" className="bg-tech-dark">Mexico</option>
                        <option value="ZA" className="bg-tech-dark">South Africa</option>
                        <option value="NG" className="bg-tech-dark">Nigeria</option>
                        <option value="KE" className="bg-tech-dark">Kenya</option>
                        <option value="Other" className="bg-tech-dark">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Quantity *</label>
                      <input
                        type="number"
                        name="quantity"
                        min="1"
                        value={quoteForm.quantity}
                        onChange={handleQuoteChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                        placeholder="Number of units"
                        required
                        disabled={submitStatus === 'loading'}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Message</label>
                    <textarea
                      name="message"
                      rows={4}
                      value={quoteForm.message}
                      onChange={handleQuoteChange}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project requirements..."
                      disabled={submitStatus === 'loading'}
                    />
                  </div>

                  {submitStatus === 'error' && (
                    <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                      <span className="text-red-300 text-sm">{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitStatus === 'loading'}
                    className="btn-primary w-full inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitStatus === 'loading' ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      'Submit Request'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredProducts = category === 'all' 
    ? products 
    : products.filter(p => p.category === category);

  return (
    <div className="min-h-screen bg-tech-dark pt-16">
      <Helmet>
        <title>Energy Storage Products | PowerCore - INMETRO Certified Lithium Batteries</title>
        <meta name="description" content="Explore our complete line of INMETRO-certified lithium battery energy storage systems for residential and commercial applications. Smart BMS technology for optimal performance." />
        <meta name="keywords" content="energy storage products, lithium battery, home energy storage, commercial battery storage, INMETRO certified, smart BMS, solar battery" />
      </Helmet>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Energy Storage Products
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            INMETRO-certified lithium battery energy storage systems with smart BMS technology for homes and businesses across Africa and South America.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-12">
          <Filter className="w-5 h-5 text-gray-400" />
          <div className="flex bg-white/5 rounded-lg p-1">
            {[
              { key: 'all', label: 'All Products' },
              { key: 'residential', label: 'Residential' },
              { key: 'commercial', label: 'Commercial' },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setCategory(item.key as 'all' | 'residential' | 'commercial')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                  category === item.key
                    ? 'bg-tech-blue text-tech-dark'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-white mb-6 text-center">Product Comparison</h2>
          <div className="card overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-6 text-gray-400 font-medium">Specification</th>
                  {products.slice(0, 3).map((product) => (
                    <th key={product.id} className="text-center py-4 px-6 text-white font-semibold">
                      {product.model}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  { key: 'Capacity', values: products.slice(0, 3).map(p => p.capacity) },
                  { key: 'Voltage', values: products.slice(0, 3).map(p => p.voltage) },
                  { key: 'Max Output', values: products.slice(0, 3).map(p => p.maxOutput) },
                  { key: 'Cycle Life', values: products.slice(0, 3).map(p => `${p.cycleLife}+`) },
                  { key: 'Weight', values: products.slice(0, 3).map(p => `${p.weight}kg`) },
                  { key: 'Price', values: products.slice(0, 3).map(p => `$${p.price}`) },
                ].map((row) => (
                  <tr key={row.key} className="border-b border-white/5 hover:bg-white/5">
                    <td className="py-4 px-6 text-gray-400">{row.key}</td>
                    {row.values.map((value, i) => (
                      <td key={i} className="text-center py-4 px-6 text-white">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
