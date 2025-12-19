import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiUrl, baseUrl } from "../../../utils/apis";

// ===========================
// TYPES
// ===========================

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

// ===========================
// API SETUP
// ===========================
export const profileApi = createApi({
    reducerPath: "profileApi",
    baseQuery: fetchBaseQuery({
        baseUrl,
        prepareHeaders: (headers) => {
            const token = sessionStorage.getItem("token");
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }
            return headers;
        },
    }),
    tagTypes: ["Profile"],

    endpoints: (builder) => ({
        // GET PROFILE
        getProfile: builder.query<ProfileApiResponse, void>({
            query: () => ({
                url: apiUrl.profileUrl,
                method: "GET",
            }),
            providesTags: ["Profile"],
        }),

        // UPDATE PROFILE
        updateProfile: builder.mutation<any, FormData>({
            query: (body) => ({
                url: apiUrl.account_Update,
                method: "PUT",
                body,
            }),
            invalidatesTags: ["Profile"],
        }),
        updateLawyerProfile: builder.mutation({
            query: (bodyData: LawyerProfile) => ({
                url: apiUrl.lawyer_Profile,
                method: "POST",
                body: bodyData,
            }),
            invalidatesTags: ["Profile"],
        }),
        updateStaffProfile: builder.mutation({
            query: (bodyData: AdminStaffProfile) => ({
                url: apiUrl.AdminStaff,
                method: "POST",
                body: bodyData,
            }),
            invalidatesTags: ["Profile"],
        }),

    }),
});

export const { useGetProfileQuery, useUpdateProfileMutation, useUpdateLawyerProfileMutation,useUpdateStaffProfileMutation } = profileApi;
