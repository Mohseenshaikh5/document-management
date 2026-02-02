export interface resultClient {
 id: number;
first_name: string;
last_name: string
pic:string|null;
gender:"M" | "F";
}

export interface LawyerAccount {
id: number;
first_name: string;
last_name: string;
pic: string | null;
gender: "M" | "F";
}

export interface CaseLawyer {
  id: number;
  account: LawyerAccount;
  license_number: string;
  experience_years: number;
  bio: string;
  rating_average: string;
}

export interface CaseSpecialization {
  id: number;
  name_en: string;
  description_en: string;
  name_ar: string;
  description_ar: string;
}


export interface Case {
  id: number;
  number: string | null;
  client: resultClient;
  lawyer: CaseLawyer | null;
  specialization: CaseSpecialization | null;
  title: string;
  description: string;
  court_name: string;
  status:"Draft"|"Ongoin" | "Closed"| "rejected";
  created_at: string;
  updated_at: string;
}


export interface CasesApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Case[];
}


export interface CasePayload {
  title: string;
  description: string;
  court_name: string;
  status: "Draft" | "Open" | "Closed";
  client_id: number;
  lawyer_id?: number;
}



export interface UpdateCasePayload extends Partial<CasePayload> {
  id: number;
}


