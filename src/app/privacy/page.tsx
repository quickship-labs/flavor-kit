import { Metadata } from 'next';
import { generateSEO } from '@/lib/seo';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = generateSEO({
  title: 'Privacy Policy',
  description: `Privacy policy for ${siteConfig.name}.`,
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
      <div className="prose prose-gray max-w-none space-y-4 text-gray-700">
        <p>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <h2 className="text-xl font-semibold text-gray-900">Information We Collect</h2>
        <p>{siteConfig.name} does not collect personal information. We do not require registration, login, or any personal data to use our tools.</p>
        <h2 className="text-xl font-semibold text-gray-900">Cookies and Advertising</h2>
        <p>We use Google AdSense to display advertisements. Google may use cookies to serve ads based on your browsing history. You can opt out of personalized advertising by visiting Google&apos;s Ads Settings.</p>
        <h2 className="text-xl font-semibold text-gray-900">Analytics</h2>
        <p>We may use analytics services to understand how visitors use our site. This data is anonymous and aggregated.</p>
        <h2 className="text-xl font-semibold text-gray-900">Third-Party Links</h2>
        <p>Our site may contain links to external websites. We are not responsible for the privacy practices of those sites.</p>
        <h2 className="text-xl font-semibold text-gray-900">Changes</h2>
        <p>We may update this policy from time to time. Changes will be posted on this page.</p>
        <h2 className="text-xl font-semibold text-gray-900">Contact</h2>
        <p>If you have questions about this privacy policy, please contact us through our website.</p>
      </div>
    </div>
  );
}
