import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryBySlug, getAllCategorySlugs, mealCategories } from '@/data/meal-ideas';
import { generateSEO } from '@/lib/seo';
import AdSense from '@/components/AdSense';

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return getAllCategorySlugs().map((category) => ({ category }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) {
    return generateSEO({ title: 'Not Found', description: 'Category not found.', path: `/meal-ideas/${category}` });
  }
  return generateSEO({
    title: `${cat.title} - Dinner Ideas & Inspiration`,
    description: cat.description,
    keywords: [cat.title.toLowerCase(), 'dinner ideas', 'meal ideas', 'what to cook'],
    path: `/meal-ideas/${cat.slug}`,
  });
}

export default async function MealCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/meal-ideas" className="text-primary-600 hover:text-primary-800 text-sm mb-4 inline-block">&larr; All Meal Ideas</Link>

      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{cat.icon} {cat.title}</h1>
      <p className="text-lg text-gray-600 mb-8">{cat.description}</p>

      <div className="space-y-4">
        {cat.mealIdeas.map((idea, i) => (
          <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
              <h2 className="text-lg font-bold text-gray-900">{idea.name}</h2>
              <div className="flex gap-2">
                <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">{idea.prepTime}</span>
                <span className="inline-block bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded">{idea.cuisine}</span>
                <span className={`inline-block text-xs px-2 py-1 rounded ${idea.difficulty === 'easy' ? 'bg-green-100 text-green-800' : idea.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                  {idea.difficulty}
                </span>
              </div>
            </div>
            <p className="text-gray-600">{idea.description}</p>
          </div>
        ))}
      </div>

      <AdSense />

      {/* Other Categories */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-gray-900 mb-4">More Meal Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {mealCategories.filter((c) => c.slug !== cat.slug).slice(0, 6).map((c) => (
            <Link
              key={c.slug}
              href={`/meal-ideas/${c.slug}`}
              className="bg-white rounded-lg p-3 shadow-sm border border-orange-100 hover:shadow-md hover:border-primary-300 transition-all text-sm"
            >
              <span className="mr-1">{c.icon}</span> {c.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
