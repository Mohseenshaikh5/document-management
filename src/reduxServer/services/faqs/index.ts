import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiUrl, baseUrl } from "../../../utils/apis";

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

export const faqApiFetching = createApi({
    reducerPath: "faqApi",
    baseQuery: fetchBaseQuery({
        baseUrl,

        prepareHeaders: (headers) => {
            const token = sessionStorage.getItem("token");

            // Always send JSON header
            headers.set("Content-Type", "application/json");

            // Add Authorization only if token exists
            if (token) {
                headers.set("Authorization", `Bearer ${token}`);
            }

            return headers;

        },
    }),
    tagTypes: ["Faq"],

    endpoints: (builder) => ({
        // ⭐ GET FAQ LIST
        getFaqList: builder.query<FaqResponse, void>({
            query: () => ({
                url: apiUrl.faqUrl,
                method: "GET",
                providesTags: ["Faq"],

            }),

        }),

        // ⭐ SIGN UP API
        postFaq: builder.mutation({
            query: (bodyData: FaqPayload) => ({
                url: apiUrl.faqUrl,
                method: "POST",
                body: bodyData,
            }),
            invalidatesTags: ["Faq"],
        }),
        updateFaq: builder.mutation<FaqItem, { id: number | string; data: Partial<FaqItem>, }>({
            query: ({ id, data }) => ({
                url: `${apiUrl.faqUrl}${id}/`,
                method: "PUT",
                body: data,
            }),
            invalidatesTags: ["Faq"],
        }),
        deleteFaq: builder.mutation<{ success: boolean; message: string }, number>({
            query: (id) => ({
                url: `${apiUrl.faqUrl}${id}/`,
                method: "DELETE",
            }),
            invalidatesTags: ["Faq"], 
        }),
    }),
});

// Auto-generated hooks
export const { useGetFaqListQuery, usePostFaqMutation, useUpdateFaqMutation,useDeleteFaqMutation } = faqApiFetching;






