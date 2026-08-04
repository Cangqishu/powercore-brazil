import { useState } from 'react';
import { Mail, Phone, MapPin, Award, Users, Globe, Shield, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { submitQuote, type QuoteData } from '../lib/quote';

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error';

const initialForm = {
  name: '',
  email: '',
  message: '',
};

export default function About() {
  const [contactForm, setContactForm] = useState(initialForm);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('loading');
    setErrorMsg('');

    const payload: QuoteData = {
      name: contactForm.name,
      email: contactForm.email,
      message: contactForm.message,
      source: 'product_quote',
    };

    const result = await submitQuote(payload);

    if (!result.success) {
      setSubmitStatus('error');
      setErrorMsg(result.error || 'Submission failed, please try again later.');
    } else {
      setSubmitStatus('success');
      setContactForm(initialForm);
    }
  };
  const stats = [
    { icon: Award, value: '10+', label: 'Years Experience' },
    { icon: Users, value: '50,000+', label: 'Customers' },
    { icon: Globe, value: '30+', label: 'Countries Served' },
    { icon: Shield, value: 'INMETRO', label: 'Certified' },
  ];

  const certifications = [
    'INMETRO',
    'CE',
    'IEC 62619',
    'IEC 62620',
    'UN 38.3',
    'IEC 62133',
    'IEEE 1547',
  ];

  return (
    <div className="min-h-screen bg-tech-dark pt-16">
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              About PowerCore
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Leading provider of smart lithium battery energy storage systems for African and South American homes and businesses.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6">
                Our Mission
              </h2>
              <p className="text-gray-400 mb-6">
                At PowerCore, we are committed to providing reliable, safe, and intelligent energy storage solutions that empower homeowners and businesses to take control of their energy future.
              </p>
              <p className="text-gray-400 mb-8">
                Our AI-powered Battery Management System (BMS) technology sets us apart, providing real-time monitoring, predictive maintenance, and cloud-based control that maximizes battery performance and lifespan.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-tech-blue/20 to-tech-green/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                      <stat.icon className="w-6 h-6 text-tech-blue" />
                    </div>
                    <p className="text-2xl font-bold text-tech-green">{stat.value}</p>
                    <p className="text-gray-500 text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden bg-white/5">
                <img
                  src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20technology%20company%20office%20team%20working%20on%20energy%20storage%20solutions&image_size=landscape_16_9"
                  alt="PowerCore Team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-tech-dark to-tech-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
              Certifications & Compliance
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Our products meet the highest safety standards for African and South American markets.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert) => (
              <div key={cert} className="card px-8 py-4 flex items-center gap-3">
                <Shield className="w-6 h-6 text-tech-blue" />
                <span className="font-semibold text-white">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
              Contact Us
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Have questions? Our team is ready to help you find the perfect energy storage solution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-tech-blue/20 to-tech-green/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-tech-blue" />
              </div>
              <h3 className="font-semibold text-white mb-2">Email</h3>
              <p className="text-gray-400">contact@powercore.com</p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-tech-blue/20 to-tech-green/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-tech-blue" />
              </div>
              <h3 className="font-semibold text-white mb-2">Phone</h3>
              <p className="text-gray-400">+1 (888) 123-4567</p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-tech-blue/20 to-tech-green/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-tech-blue" />
              </div>
              <h3 className="font-semibold text-white mb-2">Address</h3>
              <p className="text-gray-400">San Francisco, CA, USA</p>
            </div>
          </div>

          <div className="mt-12 card">
            {submitStatus === 'success' ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-tech-green/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-tech-green" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-400 mb-4">
                  Thank you for reaching out. Our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitStatus('idle')}
                  className="text-tech-blue hover:text-tech-green transition-colors text-sm font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-semibold text-white mb-6">Send us a message</h3>
                <form onSubmit={handleContactSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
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
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors"
                      placeholder="your@email.com"
                      required
                      disabled={submitStatus === 'loading'}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-gray-300 text-sm font-medium mb-2">Message *</label>
                    <textarea
                      rows={4}
                      name="message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-tech-blue focus:outline-none transition-colors resize-none"
                      placeholder="Tell us about your project..."
                      required
                      disabled={submitStatus === 'loading'}
                    />
                  </div>

                  {submitStatus === 'error' && (
                    <div className="md:col-span-2 flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3">
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                      <span className="text-red-300 text-sm">{errorMsg}</span>
                    </div>
                  )}

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      disabled={submitStatus === 'loading'}
                      className="btn-primary w-full inline-flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {submitStatus === 'loading' ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Send Message'
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
