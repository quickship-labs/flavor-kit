'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { QuizEngine, QuizQuestion } from '@/lib/quiz-engine';

interface Props {
  questions: QuizQuestion[];
  resultBasePath: string;
}

export default function QuizPlayer({ questions, resultBasePath }: Props) {
  const router = useRouter();
  const [currentQ, setCurrentQ] = useState(0);
  const [engine] = useState(() => new QuizEngine());
  const [selected, setSelected] = useState<number | null>(null);

  const question = questions[currentQ];
  const progress = ((currentQ) / questions.length) * 100;

  const handleAnswer = (optionIndex: number) => {
    setSelected(optionIndex);
    setTimeout(() => {
      engine.addAnswer(question.options[optionIndex].scores);
      if (currentQ < questions.length - 1) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
      } else {
        const result = engine.calculateTopResult();
        router.push(`${resultBasePath}/${result}`);
      }
    }, 400);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-500 mb-1">
          <span>Question {currentQ + 1} of {questions.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-primary-500 h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-orange-100">
        <h2 className="text-xl font-bold text-gray-900 mb-6">{question.question}</h2>
        <div className="space-y-3">
          {question.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={selected !== null}
              className={`w-full text-left px-4 py-3 rounded-lg border transition-all ${
                selected === i
                  ? 'border-primary-500 bg-primary-50 text-primary-900'
                  : 'border-gray-200 hover:border-primary-300 hover:bg-orange-50'
              }`}
            >
              {opt.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
