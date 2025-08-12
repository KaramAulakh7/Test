import { Field, ErrorMessage } from "formik";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import PercentIcon from "@mui/icons-material/Percent"; // Import percentage icon
import { useState, forwardRef } from "react";
import { Box, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const FormField = forwardRef((props: FormFieldProps, ref) => {
  const {
    fieldName,
    type,
    label, 
    placeholder,
    suffix,
    prefix,
    disabled = false,
    children,
    labelColor = "black",
    labelFontSize = "14px",
    labelFontWeight = "500",
    labelClassName = "text-black",
    formik,
    preChildren,
    className,
    isText,
    showPercentageIcon = false,
    min,
    max,
    error
  } = props;

  const [fieldType, setFieldType] = useState(type);
  const [value, setValue] = useState("");

  const password_toggle = () => {
    setFieldType(fieldType === "text" ? "password" : "text");
  };
console.log(preChildren,":>preChildren90ioj")
  return (
    <div className="w-full flex-col flex relative my-2 form_field">
      {label && (
        <label
          htmlFor={fieldName}
          className={`block text-sm font-medium mb-1 ${labelClassName}`}
        >
          {label}
        </label>
      )}
      {suffix && (
        <div className="suffix">
          <img src={suffix} alt="suffix" />
        </div>
      )}
      <Field
        key={fieldName}
        name={fieldName}
        type={fieldType}
        className={`input-field border rounded-md border-[#e2e8f0] ${suffix && "px-10"} ${children && "pr-40"} ${
          preChildren && "pl-8"
        } ${className} p-[10px]`}
        placeholder={placeholder}
        readOnly={disabled}
        ref={ref}
        error={error}
        onKeyDown={(e: any) => {
          if (
            isText && // Restrict only text fields
            !/^[a-zA-Z\s]*$/.test(e.key) &&
            e.key !== "Backspace"
          ) {
            e.preventDefault();
          }
        }}
        onChange={(e: any) => {
          if (isText) {
            const alphabetOnly = e.target.value.replace(/[^a-zA-Z\s]/g, ""); // Allow alphabets & spaces
            if (formik) {
              formik.setFieldValue(fieldName, alphabetOnly);
            } else {
              e.target.value = alphabetOnly;
            }
          } else {
            if (formik) {
              formik.setFieldValue(fieldName, e.target.value);
            } else {
              e.target.value = e.target.value; // Normal input for other fields
            }
          }
        }}
        min={0}
        max={1000}
      />
      {value?.startsWith("https://") && (
        <Typography position={"absolute"} right={"146px"} top={"40px"}>
          <CloseIcon
            sx={{ zIndex: 999, cursor: "pointer" }}
            onClick={() => {
              formik.setFieldValue(fieldName, "");
              setValue("");
            }}
          />
        </Typography>
      )}
      {prefix && (
        <img className="prefix cursor-pointer" src={prefix} alt="prefix" />
      )}
      {children && (
        <Box position={"absolute"} right={"6px"} bottom={"13px"}>
          {children}
        </Box>
      )}
      {preChildren && (
        <Box position={"absolute"} left={"9px"} bottom={"15px"} top={"35px"}>
          {preChildren}
        </Box>
      )}
      {(fieldName === "password" ||
        fieldName === "newPassword" ||
        fieldName === "confirmPassword") && (
        <div>
          {fieldType === "text" && (
            <VisibilityOffIcon
              className={`prefix cursor-pointer absolute right-0 top-[50%]`}
              onClick={password_toggle}
            />
          )}
          {fieldType === "password" && (
            <RemoveRedEyeIcon
              className={`prefix cursor-pointer absolute right-2 top-[47%]`}
              onClick={password_toggle}
            />
          )}
        </div>
      )}
      {showPercentageIcon && (
        <div
          style={{
            position: "absolute",
            right: "10px",
            top: "65%",
            transform: "translateY(-50%)",
          }}
        >
          <PercentIcon className="text-gray-500" />
        </div>
      )}
      <ErrorMessage component="div" name={fieldName}>
        {(msg: string) => (
          <div className="validation-err-message bottom-[-17px] text-sm text-red-500">
            {msg}
          </div>
        )}
      </ErrorMessage>
    </div>
  );
});

export default FormField;

interface FormFieldProps {
  fieldName: string;
  type: string;
  className?: string;
  label?: string;
  placeholder: string;
  suffix?: string;
  prefix?: any;
  labelColor?: string;
  labelFontWeight?: string;
  labelFontSize?: string;
  disabled?: boolean;
  children?: React.ReactNode;
  formik?: any;
  preChildren?: any;
  showPercentageIcon?: boolean;
  isText?: boolean;
  value?: any;
  onChange?: any;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  labelClassName?: string;
  min?: number;
  max?: number;
  error?: string;
}
