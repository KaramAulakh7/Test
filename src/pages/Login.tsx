import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { Form, Formik } from "formik";
import { Checkbox,  } from "@mui/material";
import * as Yup from "yup";
import { useTranslation } from "react-i18next";
import { FormField } from "../components/common/FormField";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import toster from "../components/toaster/toster";
import type { IError } from "../models/general/ErrorType";
import type { ILoginResponse } from "../models/general/api/LoginResponse";
import CommonButton from "../components/common/CommonButton";
import { useNotification } from "../hooks/useNotifications";
import { useLoginMutation } from "../services/authService";

type LoginResponseData = {
  data: ILoginResponse;
  error: IError;
};

const Login = () => {
  const { t } = useTranslation();
  const { displayNotification } = useNotification();
  const [email] = useState("coach@example.com");
  const [password] = useState("password");
  const [showPassword, setShowPassword] = useState(false);
  const [login, isLoading] = useLoginMutation();
  const [deviceId, setDeviceId] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isDeviceIdLoading, setIsDeviceIdLoading] = useState(true);
  // useEffect(() => {
  //   // setIsDeviceIdLoading(true);
  //   SendRequest()
  //     .then((device_id: any) => {
  //       setDeviceId(device_id);
  //       // setIsDeviceIdLoading(false);
  //     })
  //     .catch((error: any) => {
  //       console.log(error);
  //       // setIsDeviceIdLoading(false);
  //     });
  // }, []);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-2xl font-bold text-primary-foreground">
                <img src="/Logos/Frame 1321316039.png" alt="myPackLogo" />
              </span>
            </div>
          </div>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            {t("Welcome")}
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
             {t("LoginParagraph")}
          </p>
        </div>

        <Card className="glass-card shadow-xl backdrop-blur-sm">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl text-center"> {t("Sign")}</CardTitle>
            <CardDescription className="text-center">
              {t("CardDescription")}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Formik
              initialValues={{ email: "", password: "" }}
              validationSchema={validationSchema}
              onSubmit={async (values) => {
                try {
                  const { data } = await login({
                    ...values,
                    verificationType: "password",
                    role: "moderator",
                    authMethod: "email",
                    deviceId: deviceId,
                    deviceType: "web",
                  });
                  console.log(data, "data");
                  if (data?.isSuccess) {
                    toster.success("Login Successfully");
                    navigate("/Dashboard");
                  }
                } catch (error) {
                  console.error("Login Failed:", error);
                }
              }}
            >
              {(formik) => (
                <Form>
                  <div className="flex flex-col gap-2">
                    <div>
                      <FormField
                        label=  {t("EmailLabel")}
                        placeholder={t("Emailplaceholder")}
                        fieldName="email"
                        type={"text"}
                        formik={formik}
                        fullWidth
                      />
                    </div>
                    <div>
                      <FormField
                        label={t("PasswordLabel")}
                        placeholder={t("Passwordplaceholder")}
                        fieldName="password"
                        type={"password"}
                        formik={formik}
                        fullWidth
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Checkbox id="remember-me" />
                        <Label
                          htmlFor="remember-me"
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                         {t("RememberLabel")}
                        </Label>
                      </div>

                      <div className="text-sm">
                        <a
                          href="#"
                          className="font-medium text-primary hover:text-primary/80 transition-colors"
                        >
                          {t("ForgotTitle")}
                        </a>
                      </div>
                    </div>
                    <div className="flex justify-center mt-2">
                      <CommonButton
                        type="submit"
                        // disabled={isDeviceIdLoading}
                        sx={{
                          width: "450px",
                          height: "40px",
                          borderRadius: "12px",
                        }}
                      >
                        {t("Signin")}
                      </CommonButton>
                    </div>
                  </div>

                  {/* Social Logins */}
                  <div className="text-center pt-5">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-32 h-[1px] bg-[#000000]"></div>
                      <div className="text-[#00000099] ">{t("ContinueTitle")}</div>
                      <div className="w-32 h-[1px] bg-[#000000]"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <button
                      type="button"
                      className="flex justify-center items-center py-2.5 px-4 border border-input rounded-xl shadow-sm bg-background text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <svg
                        className="h-5 w-5 mr-2"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                          fill="#4285F4"
                        />
                        <path
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                          fill="#34A853"
                        />
                        <path
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                          fill="#FBBC05"
                        />
                        <path
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                          fill="#EA4335"
                        />
                      </svg>
                      {t("GoogleBtn")}
                    </button>

                    <button
                      type="button"
                      className="flex justify-center items-center py-2.5 px-4 border border-input rounded-xl shadow-sm bg-background text-sm font-medium hover:bg-muted transition-colors"
                    >
                      <svg
                        className="h-5 w-5 mr-2"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 0C4.477 0 0 4.477 0 10c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V19c0 .27.16.59.67.5C17.14 18.16 20 14.42 20 10A10 10 0 0 0 10 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                     {t("GithubBtn")} 
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
          {t("Don'tAccount")} 
          <Link
            to=""
            className="font-medium text-primary hover:text-primary/80 transition-colors"
          >
             {t("SIgnNow")} 
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email format")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});
