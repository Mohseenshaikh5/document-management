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
        getConsultationsList: builder.query<
            ConsultationsResponse,
            {
                search?: string;
                specialization_id?: number | string;
                status?: string;
                consultation_type?: string;
                page: number;
                limit: number;
            }
        >({
            query: (params) => ({
                url: apiUrl.consultations,
                method: "GET",
                params,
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
            invalidatesTags: (result, error, { id }) => [
                { type: "consultations", id },
            ],
        }),
        deleteConsultations: builder.mutation<{ success: boolean; message: string }, string>({
            query: (id) => ({
                url: `${apiUrl.consultations}${id}/`,
                method: "DELETE",
            }),
            invalidatesTags: ["consultations"],
        }),
        getDetailsConsultations: builder.query<
            ConsultationDetailsResponse,
            string | number
        >({
            query: (id) => `${apiUrl.consultations}${id}/`,
            providesTags: (result, error, id) => [
                { type: "consultations", id },
            ],
        }),

    }),
});

export const { useGetConsultationsListQuery, usePostConsultationsMutation, useDeleteConsultationsMutation, useUpdateConsultationsMutation, useGetDetailsConsultationsQuery } = ConsultationsApiFetching;






