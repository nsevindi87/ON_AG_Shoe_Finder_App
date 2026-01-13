export interface Shoe {
    id: string;
    name: string;
    rating: number;
}

export interface Answer {
  copy: string;
  nextQuestion: number | string | null;
  ratingIncrease: Record<string, number>;
}