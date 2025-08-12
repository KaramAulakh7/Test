import React, { forwardRef } from "react";
import { Input } from "../ui/input";
import { cn } from "../../lib/utils";
import { TextArea } from "./TeaxtArea";
import { Label } from "@radix-ui/react-label";

export interface FormFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: any;
  fieldName?: string;
  dateFormat?: string;
  helperText?: string;
  error?: any;
  formik?: any,
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
  as?: "input" | "textarea";
  rows?: number;
  placeholder?: any;
  placeholderText?: any;
}

const FormField = forwardRef<HTMLInputElement, FormFieldProps>(
  (
    {
      className,
      dateFormat,
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      iconRight,
      fullWidth = false,
      as = "input",
      rows = 3,
      placeholder,
      placeholderText,
      ...props
    },
    ref
  ) => {
    return (
      <div className={cn("mb-4", fullWidth && "w-full")}>
        {label && (
          <Label
            htmlFor={props.id}
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </Label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted-foreground">
              {leftIcon}
            </div>
          )}

          {as === "textarea" ? (
            <TextArea
              className={cn(
                leftIcon && "pl-10",
                error && "border-destructive focus-visible:ring-destructive",
                className
              )}
              rows={rows}
              {...(props as any)}
            />
          ) : (
            <Input
              className={cn(
                leftIcon && "pl-10",
                rightIcon && "pr-10",
                error && "border-destructive focus-visible:ring-destructive",
                className
                
              )}
              placeholder={placeholder}
              ref={ref}
              {...props}
            />
          )}

          {rightIcon && as !== "textarea" && (
            <div className="absolute inset-y-0 right-0 flex items-center pr-3">
              {rightIcon}
            </div>
          )}
        </div>
        {error ? (
          <p className="mt-1 text-sm text-destructive">{error}</p>
        ) : helperText ? (
          <p className="mt-1 text-sm text-muted-foreground">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

FormField.displayName = "FormField";

export { FormField };
