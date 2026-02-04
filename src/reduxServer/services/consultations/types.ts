export interface ConsultationClient {
    id: number;
    first_name: string;
    last_name: string;
    pic: string | null;
    gender: "M" | "F";
}

export interface ConsultationLawyerAccount {
    id: number;
    first_name: string;
    last_name: string;
    pic: string | null;
    gender: "M" | "F";
}

export interface ConsultationLawyer {
    id: number;
    account: ConsultationLawyerAccount;
    license_number: string;
    experience_years: number;
    bio: string;
    rating_average: string;
}

export interface ConsultationsApiItem {
    documents: any[];
    specialization: any;
    id: number;
    client: ConsultationClient;
    lawyer: ConsultationLawyer;
    title: string;
    description: string;
    consultation_type: string;
    status: string;
    scheduled_time: string;
    created_at: string;
    updated_at: string;
}

export interface ConsultationsResponse {
    count: number;
    success: boolean;
    results: any;
    consultations: ConsultationsApiItem[];
}

export interface ConsultationDetailsResponse {
    success: boolean;
    consultation: ConsultationsApiItem;
}

// Payload for Creating New Consultation
export interface ConsultationsPayload {
    client_id: string;
    lawyer_id: string;
    title: string;
    description: string;
    consultation_type: string;
    status: string;
    scheduled_time: string;
}