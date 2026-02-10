import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTechniqueBySlug, getAllTechniqueSlugs } from '@/data/techniques';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllTechniqueSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tech = getTechniqueBySlug(slug);
  if (!tech) {
    return generateSEO({ title: 'Not Found', description: 'Technique not found.', path: `/techniques/${slug}` });
  }
  return generateSEO({
    title: `${tech.name} - Cooking Technique Guide`,
    description: tech.description,
    keywords: [tech.name.toLowerCase(), 'cooking technique', 'how to cook', `${tech.name.toLowerCase()} guide`],
    path: `/techniques/${tech.slug}`,
  });
}

export default async function TechniqueDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tech = getTechniqueBySlug(slug);
  if (!tech) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/techniques" className="text-primary-600 hover:text-primary-800 text-sm mb-4 inline-block">&larr; All Techniques</Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{tech.name}</h1>
      <span className={`inline-block text-xs px-2 py-1 rounded mb-6 ${tech.difficulty === 'beginner' ? 'bg-green-100 text-green-800' : tech.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
        {tech.difficulty}
      </span>
      <p className="text-lg text-gray-600 mb-8">{tech.description}</p>

      {/* Steps */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Step-by-Step Guide</h2>
        <ol className="space-y-4">
          {tech.steps.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-100 text-primary-800 font-bold flex items-center justify-center text-sm">
                {i + 1}
              </span>
              <p className="text-gray-700 pt-1">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Best For */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Best For</h2>
        <div className="flex flex-wrap gap-2">
          {tech.bestFor.map((item, i) => (
            <span key={i} className="bg-orange-50 text-orange-800 px-3 py-1 rounded-full text-sm">{item}</span>
          ))}
        </div>
      </div>

      <AdSense />

      {/* Tips */}
      <div className="bg-orange-50 rounded-xl p-6 border border-orange-100 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-3">Pro Tips</h2>
        <ul className="space-y-2">
          {tech.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-primary-500 mt-1">&#8226;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Related */}
      {tech.relatedSlugs.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related Techniques</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {tech.relatedSlugs.map((rs) => {
              const related = getTechniqueBySlug(rs);
              if (!related) return null;
              return (
                <Link key={rs} href={`/techniques/${rs}`} className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all">
                  <h3 className="font-semibold text-gray-900">{related.name}</h3>
                  <span className={`inline-block text-xs px-2 py-1 rounded mt-1 ${related.difficulty === 'beginner' ? 'bg-green-100 text-green-800' : related.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                    {related.difficulty}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
