// FAQ Item Type
export interface FaqItem {
    id: number | string;
    question_en: string;
    answer_en: string;
    question_ar: string;
    answer_ar: string;
    created_at: string;
    updated_at: string;
    message: string
}

export interface FaqResponse {
    success: boolean;
    data: FaqItem[];
}
// Signup Payload Type (modify as needed)
export interface FaqPayload {
    question_en: string;
    answer_en: string;
    question_ar: string;
    answer_ar: string;
}