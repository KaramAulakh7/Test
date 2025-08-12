
import { Button as MuiButton } from "@mui/material";
import type { ButtonProps } from "../../models/general/ButtonType";


export default function Button(props: ButtonProps) {
  const { type, children, size, text, color, variant, onClick, sx, disabled,className='flex justify-center items-center gap-1' } =
    props;

  return (
    <MuiButton
      type={type}
      className={className}
      size={size || "small"}
      variant={variant || "contained"}
      color={color || "primary"}
      onClick={onClick}
      disabled={disabled}
      sx={{
        borderRadius: "9999px",
        padding: "8px 20px", 
        "@media (max-width: 1536px)": {
          padding: "6px 20px", 
          fontSize: "10px", 
        },
        ...sx,
      }}
    >
      {text || children}
    </MuiButton>
  );
}