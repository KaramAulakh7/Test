import { Box, useTheme, useMediaQuery } from "@mui/material";
import { Outlet } from "react-router-dom";


const AuthLayout = () => {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("md"));
  return (
    <Box width="100%" height="100%" bgcolor="#fafafa" padding="32px">
      <Box
        width="100%"
        height="100%"
        borderRadius="24px"
        display="flex"
        justifyContent="center"
        alignItems="center"
        padding="32px"
        bgcolor="#f0f2f5"
      >
    
          {/* <img width="100%" src={Images.AUTH_FOREGROUND} alt="logo-img" /> */}
        <Box bgcolor="#f5f5f5" padding="30px 40px" borderRadius="12px" flex="1">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AuthLayout;
 