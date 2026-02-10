import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Meal Ideas - What to Cook for Dinner Tonight',
    template: '%s | FlavorKit',
  },
};

export default function MealIdeasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
