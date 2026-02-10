import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Cooking Style Quiz - What Kind of Cook Are You?',
    template: '%s | FlavorKit',
  },
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
