import QuizPlayer from '@/components/QuizPlayer';
import { cookingQuizQuestions } from '@/data/cooking-quiz';

export default function QuizPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What&apos;s Your Cooking Style?</h1>
        <p className="text-lg text-gray-600">Answer 10 quick questions to discover your unique cooking personality.</p>
      </div>
      <QuizPlayer questions={cookingQuizQuestions} resultBasePath="/quiz/results" />
    </div>
  );
}
