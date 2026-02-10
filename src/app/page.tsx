import Link from 'next/link';
import AdSense from '@/components/AdSense';

const features = [
  { title: 'Unit Converter', description: 'Convert cups to grams, Fahrenheit to Celsius, tablespoons to cups, and more.', href: '/converter', icon: '⚖️' },
  { title: 'Food Substitutions', description: 'Run out of an ingredient? Find the perfect substitute for eggs, butter, milk, and 26 more.', href: '/substitutions', icon: '🔄' },
  { title: 'Cooking Time Calculator', description: 'Exact cooking times for chicken, steak, salmon, turkey, and more — by method and doneness.', href: '/cooking-time', icon: '⏱️' },
  { title: 'Meal Ideas', description: 'What to cook for dinner? Browse 14 categories from 30-minute meals to comfort food.', href: '/meal-ideas', icon: '🍽️' },
  { title: 'Measurement Charts', description: 'Kitchen equivalents, abbreviations, produce yields, can sizes, and portion guides.', href: '/measurements', icon: '📏' },
  { title: 'Cooking Techniques', description: 'Master sautéing, roasting, braising, grilling, and other essential cooking methods.', href: '/techniques', icon: '👨‍🍳' },
  { title: 'Nutrition Calculator', description: 'Calculate calories, macros, BMI, and TDEE to support your health goals.', href: '/nutrition', icon: '🥗' },
  { title: 'Seasonal Produce', description: 'Discover what fruits and vegetables are in season for the freshest, most affordable meals.', href: '/seasonal', icon: '🌿' },
  { title: 'Cooking Quiz', description: 'Find out your cooking style! Are you a Home Chef, Adventurous Cook, or Gourmet Enthusiast?', href: '/quiz', icon: '❓' },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-900 via-orange-800 to-primary-800 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Your Essential Kitchen Companion</h1>
          <p className="text-lg md:text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Free cooking tools, converters, substitution guides, and meal ideas — everything you need to cook with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/converter"
              className="inline-block bg-white text-primary-900 font-semibold px-8 py-3 rounded-lg hover:bg-orange-100 transition-colors"
            >
              Unit Converter
            </Link>
            <Link
              href="/substitutions"
              className="inline-block border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              Find a Substitution
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Cooking Tools & Guides</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all group"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <AdSense />

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary-800 to-orange-700 text-white py-12 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Never Get Stuck in the Kitchen Again</h2>
          <p className="text-orange-100 mb-6">
            From converting cups to grams to finding the perfect egg substitute — FlavorKit has you covered.
          </p>
          <Link
            href="/cooking-time"
            className="inline-block bg-white text-primary-900 font-semibold px-8 py-3 rounded-lg hover:bg-orange-100 transition-colors"
          >
            Cooking Time Calculator
          </Link>
        </div>
      </section>
    </>
  );
}
