import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiUrl, baseUrl } from "../../../utils/apis";

// Consultation Item Type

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
    documents: ConsultationClient[];
}

export interface ConsultationsResponse {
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

export const ConsultationsApiFetching = createApi({
    reducerPath: "ConsultationsApi",
    baseQuery: fetchBaseQuery({
        baseUrl,

        prepareHeaders: (headers) => {
            const token = sessionStorage.getItem("token");

            headers.set("Content-Type", "application/json");

            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }

            return headers;

        },
    }),
    tagTypes: ["consultations"],

    endpoints: (builder) => ({
        getConsultationsList: builder.query<ConsultationsResponse, { search?: string }>({
            query: ({ search }) => ({
                url: `${apiUrl.consultations}?search=${search}`,
                method: "GET",
        //      params: {
        //     search,
        // },
            }),
            providesTags: ["consultations"],
        }),


        postConsultations: builder.mutation({
            query: (bodyData: ConsultationsPayload) => ({
                url: apiUrl.consultations,
                method: "POST",
                body: bodyData,
            }),
            invalidatesTags: ["consultations"],
        }),
        updateConsultations: builder.mutation<ConsultationsApiItem, { id: number | string; data: Partial<ConsultationsPayload>, }>({
            query: ({ id, data }) => ({
                url: `${apiUrl.consultations}${id}/`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: ["consultations"],
        }),
        deleteConsultations: builder.mutation<{ success: boolean; message: string }, string>({
            query: (id) => ({
                url: `${apiUrl.consultations}${id}/`,
                method: "DELETE",
            }),
            invalidatesTags: ["consultations"],
        }),
        getDetailsConsultations: builder.mutation<ConsultationDetailsResponse, string>({
            query: (id) => ({
                url: `${apiUrl.consultations}${id}/`,
                method: "GET",
            }),
        }),

    }),
});

export const { useGetConsultationsListQuery, usePostConsultationsMutation, useDeleteConsultationsMutation, useUpdateConsultationsMutation, useGetDetailsConsultationsMutation } = ConsultationsApiFetching;






