import { useState } from 'react';
import { Download, FileText, Shield, Zap, TrendingUp, Globe, ArrowRight, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { submitQuote, type QuoteData } from '../lib/quote';

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

const initialForm = {
  name: '',
  email: '',
  company: '',
  phone: '',
  country: '',
};

export default function Whitepaper() {
  const [formData, setFormData] = useState(initialForm);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const benefits = [
    { icon: Zap, title: 'AI-Powered BMS', desc: 'Machine learning algorithms for precise battery management' },
    { icon: Shield, title: 'INMETRO Certified', desc: 'Meets African and South American safety standards' },
    { icon: TrendingUp, title: 'Predictive Analytics', desc: '48-hour advance fault warning' },
    { icon: Globe, title: 'Cloud Integration', desc: 'Real-time remote monitoring from anywhere' },
  ];

  const tableOfContents = [
    '1. BMS Technology Evolution',
    '2. Smart BMS Core Architecture',
    '3. AI Algorithm Deep Dive',
    '4. Safety Protection Mechanisms',
    '5. African and South American Market Applications',
    '6. Case Studies',
    '7. Technical Specifications',
    '8. Future Development Trends',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('loading');
    setErrorMsg('');

    const payload: QuoteData = {
      name: formData.name,
      email: formData.email,
      company: formData.company || undefined,
      phone: formData.phone || undefined,
      country: formData.country,
      source: 'whitepaper_download',
    };

    const result = await submitQuote(payload);

    if (!result.success) {
      setSubmitStatus('error');
      setErrorMsg(result.error || '提交失败，请稍后重试。');
    } else {
      setSubmitStatus('success');
      setFormData(initialForm);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-tech-dark pt-16">
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-tech-blue/10 border border-tech-blue/30 rounded-full px-4 py-2 mb-6">
              <FileText className="w-4 h-4 text-tech-blue" />
              <span className="text-tech-blue text-sm font-medium">Technical Whitepaper</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Advanced Battery Management System Technology
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Download our comprehensive whitepaper to learn about AI-powered BMS technology and how it transforms home energy storage systems.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="card p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-tech-blue to-tech-green rounded-xl flex items-center justify-center">
                    <FileText className="w-8 h-8 text-tech-dark" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">Smart BMS Technology</h3>
                    <p className="text-gray-400 text-sm">Whitepaper | 2026 Edition</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-semibold text-white mb-4">Table of Contents</h4>
                  <ul className="space-y-2">
                    {tableOfContents.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-gray-400 text-sm">
                        <div className="w-1.5 h-1.5 bg-tech-blue rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {benefits.map((benefit) => (
                    <div key={benefit.title} className="bg-white/5 rounded-xl p-4 text-center">
                      <benefit.icon className="w-6 h-6 text-tech-blue mx-auto mb-2" />
                      <h5 className="font-medium text-white text-sm">{benefit.title}</h5>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              {submitStatus === 'success' ? (
                <div className="card p-8 text-center">
                  <div className="w-20 h-20 bg-tech-green/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-tech-green" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-4">
                    Thank You!
                  </h3>
                  <p className="text-gray-400 mb-6">
                    Your download link has been sent to your email. If you don't see it, please check your spam folder.
                  </p>
                  <p className="text-gray-500 text-sm">
                    Our technical team will also contact you shortly to discuss your energy storage needs.
                  </p>
                  <button
                    onClick={() => setSubmitStatus('idle')}
                    className="text-tech-blue hover:text-tech-green transition-colors text-sm font-medium mt-4"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <div className="card p-8">
                  <h3 className="font-display text-xl font-bold text-white mb-6">
                    Download the Whitepaper
                  </h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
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
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                        placeholder="your@email.com"
                        required
                        disabled={submitStatus === 'loading'}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm font-medium mb-2">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                        placeholder="Company name"
                        disabled={submitStatus === 'loading'}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-gray-300 text-sm font-medium mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                          placeholder="+1 (555) 000-0000"
                          disabled={submitStatus === 'loading'}
                        />
                      </div>
                      <div>
                        <label className="block text-gray-300 text-sm font-medium mb-2">Country *</label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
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
                        <>
                          <Download className="w-5 h-5" />
                          Download Whitepaper
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                  <p className="text-gray-500 text-xs mt-4 text-center">
                    By submitting, you agree to receive updates about our products and services.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-tech-dark to-tech-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
              Key Insights from the Whitepaper
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Discover how smart BMS technology is revolutionizing the energy storage industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '±1.5%', label: 'SOC Accuracy', desc: 'AI-powered estimation' },
              { value: '48h', label: 'Fault Prediction', desc: 'Advance warning system' },
              { value: '90%+', label: 'Balancing Efficiency', desc: 'Active cell balancing' },
              { value: '20%', label: 'Longer Lifespan', desc: 'Extended battery life' },
            ].map((stat) => (
              <div key={stat.label} className="card text-center">
                <p className="text-4xl font-bold text-tech-green mb-2">{stat.value}</p>
                <p className="font-semibold text-white mb-1">{stat.label}</p>
                <p className="text-gray-500 text-xs">{stat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
