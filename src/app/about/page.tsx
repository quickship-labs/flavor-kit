import { Metadata } from 'next';
import Link from 'next/link';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'About FlavorKit',
  description: 'FlavorKit is a free collection of cooking tools, kitchen converters, food substitution guides, and meal planning resources.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About FlavorKit</h1>
      <div className="prose prose-gray max-w-none space-y-4">
        <p className="text-lg text-gray-600">
          FlavorKit is your essential kitchen companion — a free collection of cooking tools designed to make your time in the kitchen easier and more enjoyable.
        </p>
        <h2 className="text-xl font-semibold text-gray-900 mt-8">Our Tools</h2>
        <ul className="space-y-2 text-gray-700">
          <li><Link href="/converter" className="text-primary-600 hover:underline">Unit Converter</Link> — Convert between cups, grams, tablespoons, Fahrenheit, Celsius, and more</li>
          <li><Link href="/substitutions" className="text-primary-600 hover:underline">Food Substitutions</Link> — Find the perfect replacement for 29 common ingredients</li>
          <li><Link href="/cooking-time" className="text-primary-600 hover:underline">Cooking Time Calculator</Link> — Exact cooking times and temperatures for 17 foods</li>
          <li><Link href="/meal-ideas" className="text-primary-600 hover:underline">Meal Ideas</Link> — Browse dinner inspiration across 14 categories</li>
          <li><Link href="/measurements" className="text-primary-600 hover:underline">Measurement Charts</Link> — Kitchen reference charts for equivalents, abbreviations, and portions</li>
          <li><Link href="/techniques" className="text-primary-600 hover:underline">Cooking Techniques</Link> — Step-by-step guides for essential cooking methods</li>
          <li><Link href="/nutrition" className="text-primary-600 hover:underline">Nutrition Calculators</Link> — Calculate calories, macros, BMI, and TDEE</li>
          <li><Link href="/seasonal" className="text-primary-600 hover:underline">Seasonal Produce</Link> — Discover what fruits and vegetables are in season</li>
          <li><Link href="/quiz" className="text-primary-600 hover:underline">Cooking Style Quiz</Link> — Find out your unique cooking personality</li>
        </ul>
        <p className="text-gray-600 mt-6">
          All tools are completely free to use. No signup required, no downloads needed — just helpful kitchen tools at your fingertips.
        </p>
      </div>
    </div>
  );
}
