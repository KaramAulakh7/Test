import { createSlice, type PayloadAction,  } from "@reduxjs/toolkit";

interface NotificationState {
  open: boolean;
  message: string;
  timeout: number;
  count: number;
  messageCount: number | null;
  dashboardData: {
    revenue: any;
    generalGraph: any;
  };
}

const notificationInitialState: NotificationState = {
  open: false,
  message: "",
  timeout: 2000,
  count: 0,
  messageCount: null,
  dashboardData: {
    revenue: null,
    generalGraph: null,
  },
};
export const notificationSlice = createSlice({
  name: "notification",
  initialState: notificationInitialState,
  reducers: {
    addNotification: (_state, action) => ({
      ...notificationInitialState,
      ...action.payload,
      open: true,
    }),
    clearNotification: (_state) => ({
      ..._state,
      open: false,
    }),
    // New reducer for count management
    setNotificationCount: (state, action: PayloadAction<number>) => {
      state.count = action.payload;
    },

    // New message count reducers
    setMessageCount: (state, action: PayloadAction<number>) => {
      state.messageCount = action.payload;
    },

    setDashboardRevenue: (state, action: PayloadAction<any>) => {
      state.dashboardData.revenue = action.payload;
    },
    setDashboardGeneralGraph: (state, action: PayloadAction<any>) => {
      state.dashboardData.generalGraph = action.payload;
    },
  },
});
export const NotificationActions = notificationSlice.actions;
export const NotificationReducer = notificationSlice;
