import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Nutrition Calculators - Calories, Macros, BMI & TDEE',
    template: '%s | FlavorKit',
  },
};

export default function NutritionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
