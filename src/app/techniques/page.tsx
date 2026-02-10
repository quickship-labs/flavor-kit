import Link from 'next/link';
import AdSense from '@/components/AdSense';
import { techniques } from '@/data/techniques';

export default function TechniquesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Cooking Techniques Guide</h1>
      <p className="text-lg text-gray-600 mb-10 max-w-3xl">
        Master essential cooking methods — from basic knife skills to advanced sous vide. Step-by-step guides for every skill level.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {techniques.map((tech) => (
          <Link
            key={tech.slug}
            href={`/techniques/${tech.slug}`}
            className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all group"
          >
            <h2 className="text-lg font-semibold text-gray-900 group-hover:text-primary-700 transition-colors mb-2">{tech.name}</h2>
            <p className="text-sm text-gray-600 mb-3">{tech.description.substring(0, 120)}...</p>
            <span className={`inline-block text-xs px-2 py-1 rounded ${tech.difficulty === 'beginner' ? 'bg-green-100 text-green-800' : tech.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
              {tech.difficulty}
            </span>
          </Link>
        ))}
      </div>

      <AdSense />
    </div>
  );
}
