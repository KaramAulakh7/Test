export interface ButtonProps {
    children?: any;
    type?: "submit" | "reset" | "button";
    text?: string;
    size?: "small" | "medium" | "large";
    color?:
      | "inherit"
      | "primary"
      | "secondary"
      | "success"
      | "error"
      | "info"
      | "warning";
    variant?: "contained" | "outlined" | "text";
    onClick?: any;
    disabled?: boolean;
    sx?: object;
    className?:string;
  }
  
  export type ButtonType = "submit" | "reset" | "button" | undefined;