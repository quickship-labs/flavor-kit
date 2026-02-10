import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCookingQuizResultById, getAllCookingQuizResultIds, cookingQuizResults } from '@/data/cooking-quiz';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ type: string }>;
}

export async function generateStaticParams() {
  return getAllCookingQuizResultIds().map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { type } = await params;
  const result = getCookingQuizResultById(type);
  if (!result) {
    return generateSEO({ title: 'Result Not Found', description: 'Quiz result not found.', path: `/quiz/results/${type}` });
  }
  return generateSEO({
    title: `You're a ${result.title}! - Cooking Style Quiz Result`,
    description: result.description,
    keywords: ['cooking style', 'cooking quiz result', result.title.toLowerCase(), 'cooking personality'],
    path: `/quiz/results/${result.id}`,
  });
}

export default async function QuizResultPage({ params }: PageProps) {
  const { type } = await params;
  const result = getCookingQuizResultById(type);
  if (!result) notFound();

  const otherResults = cookingQuizResults.filter((r) => r.id !== result.id);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <p className="text-primary-600 font-semibold mb-2">Your Cooking Style Is...</p>
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{result.title}</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">{result.description}</p>
      </div>

      {/* Traits */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Your Traits</h2>
        <div className="grid grid-cols-2 gap-3">
          {result.traits.map((trait, i) => (
            <div key={i} className="bg-orange-50 rounded-lg p-3 text-center">
              <span className="text-gray-800 font-medium">{trait}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tips */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100 mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Tips for You</h2>
        <ul className="space-y-2">
          {result.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-gray-700">
              <span className="text-primary-500 mt-1">&#8226;</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Fun Fact */}
      <div className="bg-primary-50 rounded-xl p-6 border border-primary-200 mb-6">
        <h2 className="text-lg font-bold text-primary-900 mb-2">Fun Fact</h2>
        <p className="text-primary-800">{result.funFact}</p>
      </div>

      <AdSense />

      {/* Retake + Other Results */}
      <div className="mt-8 text-center">
        <Link href="/quiz" className="inline-block bg-primary-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors mb-8">
          Retake Quiz
        </Link>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Other Cooking Styles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {otherResults.map((r) => (
            <Link key={r.id} href={`/quiz/results/${r.id}`} className="bg-white rounded-lg p-4 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all">
              <h3 className="font-semibold text-gray-900">{r.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{r.description.substring(0, 80)}...</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
