import Link from 'next/link';
import { siteConfig } from '@/lib/config';

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-orange-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-white text-lg font-bold mb-3">{siteConfig.name}</h3>
            <p className="text-sm text-orange-300">
              Your essential kitchen companion. Free cooking tools, converters, and guides.
            </p>
          </div>

          {/* Tools */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">Tools</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/converter" className="hover:text-white transition-colors">Unit Converter</Link></li>
              <li><Link href="/substitutions" className="hover:text-white transition-colors">Substitutions</Link></li>
              <li><Link href="/cooking-time" className="hover:text-white transition-colors">Cook Times</Link></li>
              <li><Link href="/nutrition" className="hover:text-white transition-colors">Nutrition</Link></li>
            </ul>
          </div>

          {/* Guides */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">Guides</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/meal-ideas" className="hover:text-white transition-colors">Meal Ideas</Link></li>
              <li><Link href="/measurements" className="hover:text-white transition-colors">Measurement Charts</Link></li>
              <li><Link href="/seasonal" className="hover:text-white transition-colors">Seasonal Produce</Link></li>
              <li><Link href="/techniques" className="hover:text-white transition-colors">Techniques</Link></li>
              <li><Link href="/quiz" className="hover:text-white transition-colors">Cooking Quiz</Link></li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-3">Info</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-orange-900 text-center text-sm text-orange-400">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
