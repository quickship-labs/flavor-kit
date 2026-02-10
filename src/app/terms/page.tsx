import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = generateSEO({
  title: 'Terms of Service',
  description: `Terms of service for ${siteConfig.name}.`,
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Terms of Service</h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-700">
        <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <h2 className="text-xl font-semibold text-gray-900">Acceptance of Terms</h2>
        <p>By using {siteConfig.name}, you agree to these terms. If you do not agree, please do not use our services.</p>
        <h2 className="text-xl font-semibold text-gray-900">Use of Service</h2>
        <p>{siteConfig.name} provides free cooking tools and calculators for informational purposes only. Results are estimates and should not be used as a substitute for professional advice.</p>
        <h2 className="text-xl font-semibold text-gray-900">Accuracy</h2>
        <p>While we strive for accuracy in all our tools and data, we make no guarantees. Cooking times, nutritional calculations, and conversions are approximations. Always use a food thermometer to verify doneness and consult nutrition labels for precise information.</p>
        <h2 className="text-xl font-semibold text-gray-900">Limitation of Liability</h2>
        <p>{siteConfig.name} is provided &quot;as is&quot; without warranties of any kind. We are not liable for any damages arising from the use of our tools.</p>
        <h2 className="text-xl font-semibold text-gray-900">Changes</h2>
        <p>We reserve the right to modify these terms at any time. Continued use of the site constitutes acceptance of updated terms.</p>
      </div>
    </div>
  );
}
