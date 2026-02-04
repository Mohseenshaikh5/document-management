// ------ Account ------
export interface Account {
    id: number;
    groups: string[];
    first_name: string;
    last_name: string;
    mobile: string;
    is_active: boolean;
    email: string;
    pic: string;
    gender: string;
    address: string;
    city: string;
}

// ------ Specialization ------
export interface Specialization {
    id: number;
    name_en: string;
    description_en: string;
    name_ar: string;
    description_ar: string;
}

// ------ Lawyer Profile ------
export interface LawyerProfile {
    id: number;
    license_number: string;
    specializations: Specialization[];
    experience_years: number;
    bio: string;
    rating_average: string;
}

// ------ Admin Staff Profile ------
export interface AdminStaffProfile {
    id: number;
    employee_id: string;
    date_joined: string;
    is_active_staff: boolean;
}

// ------ Main Profile Response ------
export interface ProfileApiResponse {
    account: any;
    code: number;
    data: {
        account: Account;
        roles: string[];
        lawyer_profile?: LawyerProfile | null;
        admin_staff_profile?: AdminStaffProfile | null;
    };
}

// ------ Profile Update Payload ------
export interface UpdateProfilePayload {
    first_name?: string;
    last_name?: string;
    mobile?: string;
    email?: string;
    address?: string;
    city?: string;
    gender?: string;
    pic?: File | string;
}