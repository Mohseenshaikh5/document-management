export interface SpecializationsApiItem {
    id: number | string;
    name_en: string;
    name_ar: string;
    description_en: string;
    description_ar: string;
    message:string
}

export interface FaqResponse {
    success: boolean;
    data: SpecializationsApiItem[];
}
export interface SpecializationsPayload {
    name_en: string;
    name_ar: string;
    description_en: string;
    description_ar: string;
}