export interface QuizQuestion {
  id: string;
  question: string;
  options: {
    text: string;
    scores: Record<string, number>;
  }[];
}

export interface QuizResult {
  id: string;
  title: string;
  description: string;
  traits: string[];
  tips: string[];
  funFact: string;
}

export class QuizEngine {
  private scores: Record<string, number> = {};

  addAnswer(questionScores: Record<string, number>) {
    for (const [key, value] of Object.entries(questionScores)) {
      this.scores[key] = (this.scores[key] || 0) + value;
    }
  }

  calculateTopResult(): string {
    let topKey = '';
    let topScore = -1;
    for (const [key, score] of Object.entries(this.scores)) {
      if (score > topScore) {
        topScore = score;
        topKey = key;
      }
    }
    return topKey;
  }

  reset() {
    this.scores = {};
  }
}
