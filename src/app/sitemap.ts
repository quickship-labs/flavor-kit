import { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/config';
import { getAllConversionSlugs } from '@/data/conversions';
import { getAllSubstitutionSlugs } from '@/data/substitutions';
import { getAllCookingTimeSlugs } from '@/data/cooking-times';
import { getAllCategorySlugs } from '@/data/meal-ideas';
import { getAllMeasurementSlugs } from '@/data/measurements';
import { getAllTechniqueSlugs } from '@/data/techniques';
import { getAllNutritionToolSlugs } from '@/data/nutrition';
import { getAllSeasonSlugs } from '@/data/seasonal-produce';
import { getAllCookingQuizResultIds } from '@/data/cooking-quiz';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/converter`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/substitutions`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/cooking-time`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/meal-ideas`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/measurements`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/techniques`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/nutrition`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/seasonal`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/quiz`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.3 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.2 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.2 },
  ];

  const converterPages: MetadataRoute.Sitemap = getAllConversionSlugs().map((slug) => ({
    url: `${baseUrl}/converter/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const substitutionPages: MetadataRoute.Sitemap = getAllSubstitutionSlugs().map((slug) => ({
    url: `${baseUrl}/substitutions/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const cookingTimePages: MetadataRoute.Sitemap = getAllCookingTimeSlugs().map((slug) => ({
    url: `${baseUrl}/cooking-time/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const mealIdeaPages: MetadataRoute.Sitemap = getAllCategorySlugs().map((slug) => ({
    url: `${baseUrl}/meal-ideas/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const measurementPages: MetadataRoute.Sitemap = getAllMeasurementSlugs().map((slug) => ({
    url: `${baseUrl}/measurements/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const techniquePages: MetadataRoute.Sitemap = getAllTechniqueSlugs().map((slug) => ({
    url: `${baseUrl}/techniques/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const nutritionPages: MetadataRoute.Sitemap = getAllNutritionToolSlugs().map((slug) => ({
    url: `${baseUrl}/nutrition/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const seasonalPages: MetadataRoute.Sitemap = getAllSeasonSlugs().map((slug) => ({
    url: `${baseUrl}/seasonal/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const quizResultPages: MetadataRoute.Sitemap = getAllCookingQuizResultIds().map((type) => ({
    url: `${baseUrl}/quiz/results/${type}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...converterPages,
    ...substitutionPages,
    ...cookingTimePages,
    ...mealIdeaPages,
    ...measurementPages,
    ...techniquePages,
    ...nutritionPages,
    ...seasonalPages,
    ...quizResultPages,
  ];
}
