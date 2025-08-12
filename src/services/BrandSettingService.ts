import { baseApi } from "./api";

export const BrandSettingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getBrand: builder.query({
      query: (id) => `/coachConfigs/${id}`,
      providesTags: ["brand"],
    }),

    updateBrand: builder.mutation({
      query: ({ id, values }: any) => {
        return {
          url: `/coachConfigs/${id}`,
          method: "PUT",
          body: values,
        };
      },
      invalidatesTags: ["brand"],
    }),

    addQrCode: builder.mutation({
      query: (values) => {
        return {
          url: `coachConfigs/createQrCode`,
          method: "POST",
          body: values,
        };
      },

      invalidatesTags: ["brand"],
    }),

    updateCoachInfo: builder.mutation({
      query: ({ id, values }) => {
        return {
          url: `users/${id}`,
          method: "put",
          body: values,
        };
      },

      invalidatesTags: ["brand"],
    }),
  }),
});

export const {
  useGetBrandQuery,
  useUpdateBrandMutation,
  useAddQrCodeMutation,
  useUpdateCoachInfoMutation,
} = BrandSettingApi;
