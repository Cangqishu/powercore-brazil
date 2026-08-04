import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function Legal() {
  const { type } = useParams<{ type: string }>();

  const isPrivacy = type === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms of Service';

  return (
    <div className="min-h-screen bg-tech-dark pt-16">
      <Helmet>
        <title>{title} | PowerCore</title>
        <meta name="description" content={`${title} for PowerCore energy storage systems.`} />
      </Helmet>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-8">{title}</h1>
        <p className="text-gray-500 text-sm mb-8">Last updated: January 2026</p>

        {isPrivacy ? (
          <div className="space-y-6 text-gray-400 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">1. Information We Collect</h2>
              <p>We collect information you provide when you submit a quote request, download our whitepaper, or contact us. This includes your name, email address, company name, phone number, country, and any message you provide.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">2. How We Use Your Information</h2>
              <p>We use your information to respond to your inquiries, provide quotes for our products, send you relevant technical information, and improve our services. We do not sell or rent your personal information to third parties.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">3. Data Storage</h2>
              <p>Your data is stored securely using Supabase infrastructure with industry-standard encryption. Access is restricted to authorized personnel only.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">4. Cookies</h2>
              <p>We use Google Analytics to understand how visitors use our website. This helps us improve our content and user experience. You can disable cookies in your browser settings.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">5. Your Rights</h2>
              <p>You have the right to request access to, correction of, or deletion of your personal data. Contact us at contact@powercore.com to exercise these rights.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">6. Contact</h2>
              <p>For privacy-related questions, email us at contact@powercore.com.</p>
            </section>
          </div>
        ) : (
          <div className="space-y-6 text-gray-400 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">1. Acceptance of Terms</h2>
              <p>By accessing and using this website, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our website.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">2. Product Information</h2>
              <p>All product descriptions, specifications, and pricing on this website are for informational purposes. Actual products may vary. Contact us for detailed specifications and quotes.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">3. Quote Requests</h2>
              <p>Submitting a quote request through our website does not constitute a purchase order. Quotes are subject to availability and final confirmation by our sales team.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">4. Intellectual Property</h2>
              <p>All content on this website, including text, graphics, logos, and technical documents, is the property of PowerCore and protected by copyright laws.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">5. Limitation of Liability</h2>
              <p>PowerCore shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or reliance on its content.</p>
            </section>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">6. Contact</h2>
              <p>For questions about these terms, email us at contact@powercore.com.</p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
