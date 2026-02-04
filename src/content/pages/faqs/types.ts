export interface FaqFormValues {
  id?: number | string;
  question_en: string;
  question_ar: string;
  answer_en: string;
  answer_ar: string;
}

export interface DeleteTarget {
  id: number;
  question: string;
}