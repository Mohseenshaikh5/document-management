export interface Specialization {
  id: number;
  name_en: string;
  description_en: string;
  name_ar: string;
  description_ar: string;
}

export interface LawyerProfile {
  id: number;
  license_number: string;
  specializations: Specialization[];
  experience_years: number;
  bio: string;
  rating_average: string;
}

export interface Lawyer {
  message: string;
  id: number;
  groups: string[];
  first_name: string;
  last_name: string;
  mobile: string | null;
  is_active: boolean;
  email: string;
  pic: string | null;
  gender: "M" | "F";
  address: string | null;
  city: string | null;
  lawyer_profile: LawyerProfile | null;
}

export interface PaginatedResponse<T> {
  success: boolean;
  total: number;
  page: number;
  data: T[];
}

export interface LawyerProfilePayload {
  license_number: string;
  experience_years: number;
  bio: string;
}

export interface LawyerPayload {
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  gender: "M" | "F";
  password?: string; 
  lawyer_profile: LawyerProfilePayload;
}
