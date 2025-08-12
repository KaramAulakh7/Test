import Endpoints from "../components/constants/Endpoints";
import { setLogout, setToken, setUser } from "../redux/slices/authSlice";
import { baseApi } from "./api";


const onLoginStarted = async ( dispatch: any, queryFulfilled: any) => {
  try {
    const { data } = await queryFulfilled;
    dispatch(setToken(data.data.session.accessToken));
    dispatch(
      setUser({
        accessToken: data.data?.session?.accessToken,
        user: data.data,
      })
    );
  } catch (_error) {
    // console.error("Error", _error);
  }
};
export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation({
      query: (values) => {
        return {
          url: Endpoints.LOGIN,
          method: "POST",
          body: values,
        };
      },
      onQueryStarted: onLoginStarted,
      invalidatesTags: ["Auth"],
    }),
   
    forgotPassword: builder.mutation({
      query: (values) => ({
        url: Endpoints.FORGOT,
        method: "POST",
        body: values,
      }),
   
    }),
    
    verifyCode: builder.mutation({
      query: (values) => ({
        url: Endpoints.OTP,
        method: "POST",
        body: values,
      }),
    }),
    // Reset Password
    resetPassword: builder.mutation({
      query: (data) => ({
        url: `${Endpoints.RESET}/${data.id}`,
        method: "PUT",
        body: data.values,
      }),
    }),
    changePassword: builder.mutation({
      query: (data) => ({
        url: `${Endpoints.CHANGE_PASSWORD}/${data.id}`,
        method: "PUT",
        body: data.values,
      }),
    }),
    // Logout
    logout: builder.mutation({
      query: (id) => ({
        url: `auths/logout/${id}`,
        method: "PUT",
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(setLogout());
          setTimeout(() => {
            dispatch(baseApi.util.resetApiState());
          }, 1000);
        } catch (error) {}
      },
    }),

    updateDeviceId: builder.mutation({
      query: ({ deviceId, refreshToken }) => {
        return {
          url: "/auths/update/deviceId",
          method: "POST",
          body: { deviceId, refreshToken },
        };
      },
    }),
  }),
  overrideExisting: true,
});
export const {
  useLoginMutation,
  useForgotPasswordMutation,
  useVerifyCodeMutation,
  useResetPasswordMutation,
  useChangePasswordMutation,
  useLogoutMutation,
  useUpdateDeviceIdMutation
} = authApi;