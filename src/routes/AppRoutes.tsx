import React, { useEffect } from "react";
import {
  BrowserRouter as Container,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { useSelector } from "react-redux";
import type { StoreModel } from "../redux/slices/store";
import LocalStorage from "../lib/LocalStorage";
import Home from "../pages/Home";
import Login from "../pages/Login";
import { LoginGuard } from "./ProtectedRoutes";
import AuthLayout from "../components/common/Layouts/AuthLayout";
import NotFound from "../pages/NotFound";
import { useUpdateDeviceIdMutation } from "../services/authService";


export const AppRoutes = () => {
 
  const accessToken = useSelector((store: StoreModel) => store.auth.token);
  const isValid = useSelector((store: StoreModel) => store.auth.token);
  const permission = Notification.permission;
  const userDeviceId = LocalStorage.getFromLocalStorage("deviceId");
  console.log(userDeviceId?.length, ">userDeviceId78yuhj")
  const [updateDeviceId] = useUpdateDeviceIdMutation();

  useEffect(() => {
    const updateDeviceToken = async () => {
      if (permission !== "granted" || (userDeviceId && userDeviceId?.length > 0)) return;

      try {
        const deviceId = await SendRequest();
        LocalStorage.setInLocalStorage("deviceId", deviceId);
        const user = LocalStorage.getFromLocalStorage("user");
        if (deviceId && user.session?.refreshToken) {
          const data = await updateDeviceId({
            deviceId,
            refreshToken: user.session?.refreshToken,
          });
          const updatedUser = {
            ...user,
            session: data?.data?.message,
          };
          LocalStorage.setInLocalStorage("user", updatedUser);
          LocalStorage.setInLocalStorage("accessToken", data?.data?.message?.accessToken);
        }
      } catch (error) {
        console.error("Error sending device ID:", error);
      }
    };
    updateDeviceToken();
  }, []);


  return (
    <Container>
      <Routes>
        <Route
          path="/"
          element={
            !isValid ? (
              <Navigate to="/login" replace />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          }
        />


        {/* Auth Routes */}
        <Route element={<LoginGuard Component={AuthLayout} />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
        </Route>
        {/* Main Routes */}
       
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Container>
  );
};

export default AppRoutes;
