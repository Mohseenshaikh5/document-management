import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { apiUrl, baseUrl } from "../../../utils/apis";

interface GetChatHistoryParams {
  case_id?: number;
  consultation_id?: number;
  page: number;
}
 const ACCESS_TOKEN =
    "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzcxMzg5MTkyLCJpYXQiOjE3Njg3OTcxOTIsImp0aSI6IjI2YmQwMzBhNGI1ZjQyMzBhMWRjMTg3MDA3MzA0ZmRhIiwidXNlcl9pZCI6NDB9.faJoJHEpoegJ_neAbenhLO0uIDSLhpKPrj1n0i2nN9s";


export const ChatHistroyApiFetching = createApi({
  reducerPath: "ChatHistoryApi",
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      const token = sessionStorage.getItem("token");

      headers.set("Content-Type", "application/json");
      if (token) {
        headers.set("Authorization", `${ACCESS_TOKEN}`);
      }

      return headers;
    },
  }),
  tagTypes: ["chatHistory"],

  endpoints: (builder) => ({
    getChatHistory: builder.query<any, GetChatHistoryParams>({
      query: ({ case_id, consultation_id, page }) => {
        const params: Record<string, number> = { page };

        if (case_id) params.case_id = case_id;
        if (consultation_id) params.consultation_id = consultation_id;

        return {
          url: apiUrl.cahtHistoryApi,
          params,
        };
      },
      providesTags: ["chatHistory"],
    }),
  }),
});

export const { useLazyGetChatHistoryQuery } = ChatHistroyApiFetching;
