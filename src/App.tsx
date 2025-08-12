import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file
import { ToastContainer } from "react-toastify";
import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { SocketEvents } from "./components/constants/Constants";
import { NotificationActions } from "./redux/slices/notificationSlice";
import type { StoreModel } from "./redux/slices/store";
import { connectSocket, disconnectSocket, getSocket } from "./socket";
import { BrandingProvider } from "./BrandingContext";
import AppRoutes from "./routes/AppRoutes";
import ThemeProvider from "./components/ThemeProvider";
import { TooltipProvider } from "./components/ui/tooltip";
import store from "./redux/slices/store";



const queryClient = new QueryClient();

const App = () => {
  const dispatch = useDispatch();
  const accessToken = useSelector((store: StoreModel) => store.auth.token);

  useEffect(() => {
    if (!accessToken) {
      console.warn("No access token found. Socket connection skipped.");
      return;
    }

    connectSocket(accessToken);
    const socket = getSocket();

    if (!socket) {
      console.error("Socket connection failed");
      return;
    }

    const handleMessageCount = (count: number) => {
      console.log("testetste", count)
      dispatch(NotificationActions.setMessageCount(count));
    };

    const handleNotificationCount = (count: number) => {
      console.log(count, ":>ihjbjknujj")
      dispatch(NotificationActions.setNotificationCount(count));
    };

    const handleRevenue = (data: any) => {
      console.log(data, ":>>>appDASHBOARD_REVENUE");
      dispatch(NotificationActions.setDashboardRevenue(data));
    };

    const handleGeneralGraph = (data: any) => {
      console.log(data, ":>>>appDASHBOARD_GENERAL_GRAPH");
      dispatch(NotificationActions.setDashboardGeneralGraph(data));
    };

    socket.on(SocketEvents.MESSAGE_COUNT, handleMessageCount);
    socket.on(SocketEvents.NOTIFICATION_COUNT, handleNotificationCount);

    socket.on(SocketEvents.DASHBOARD_REVENUE, handleRevenue);
    socket.on(SocketEvents.DASHBOARD_GENERAL_GRAPH, handleGeneralGraph);

    return () => {
      if (socket) {
        socket.off(SocketEvents.MESSAGE_COUNT, handleMessageCount);
        socket.off(SocketEvents.NOTIFICATION_COUNT, handleNotificationCount);
        socket.off(SocketEvents.DASHBOARD_REVENUE, handleRevenue);
        socket.off(SocketEvents.DASHBOARD_GENERAL_GRAPH, handleGeneralGraph);
      }
      disconnectSocket();
    };
  }, [accessToken, dispatch]);

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrandingProvider>
          <ThemeProvider>
            <TooltipProvider>
              <AppRoutes />
              <ToastContainer />
              {/* <Sonner /> */}
            </TooltipProvider>
          </ThemeProvider>
        </BrandingProvider>
      </QueryClientProvider>
    </Provider>
  )
}

export default App;
