import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Food Substitutions Guide - Ingredient Replacements',
    template: '%s | FlavorKit',
  },
};

export default function SubstitutionsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
