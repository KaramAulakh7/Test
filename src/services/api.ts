import {
  createApi,
  fetchBaseQuery,
  type BaseQueryApi,
} from "@reduxjs/toolkit/query/react";
import Constants from "../components/constants/Constants";
import LocalStorage from "../lib/LocalStorage";
import { setLogout } from "../redux/slices/authSlice";
import toster from "../components/toaster/toster";

type AuthState = {
  auth: {
    token: string;
  };
};
const baseQuery = fetchBaseQuery({
  baseUrl: Constants.HOST + Constants.API_VERSION,
  // credentials: "include",
  prepareHeaders: (
    headers: Headers,
    api: Pick<
      BaseQueryApi,
      "getState" | "endpoint" | "extra" | "type" | "forced"
    >
  ): Headers => {
    const token = (api.getState() as AuthState).auth.token;

    if (token && api.endpoint !== "getRefresh") {
      headers.set("x-access-token", `${token}`);
    }
    return headers;
  },
  timeout: 40000,
});
const baseQueryInterceptor = async (args:any, api:any, options:any) => {
  let result = await baseQuery(args, api, options);
  if (result.error?.status === 403) {
    LocalStorage.clearLocalStorage();
    api.dispatch(setLogout());
  }
  if ((result?.data as { isSuccess: boolean })?.isSuccess) {
  } else if (result?.error?.data) {
    toster.error((result?.error?.data as { message: string })?.message);
  } else {
    toster.error((result?.data as { message: string })?.message);
  }
  return result;
};
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryInterceptor,
  tagTypes: [
    "Auth",
    "Music",
    "users",
    "Categories",
    "Session",
    "Config",
    "Organization",
    "enquiries",
    "plans",
    "groups",
    "clients",
    "transactions",
    "workouts",
    "meal",
    "exercise",
    "workoutplanner",
    "mealplanner",
    "leads",
    "taskplanner",
    "appointments",
    "offers",
    "dashboard",
    "brand",
    "qrcode",
    "googlecalendar",
    "availability",
    "schedule",
    "chat",
    "CoachPortfolio",
    "clientsOnboarding",
    "profile",
    "price",
    "notification",
    "progressImg",
    "client",
    "historyworkouts",
    "historytasks",
    "historysession",
    "globalSearch",
    "waterTrack"
  ],
  endpoints: () => ({}),
});
