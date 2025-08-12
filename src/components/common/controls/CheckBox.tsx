  import {
    FormControl,
    FormControlLabel,
    Checkbox as MuiCheckbox,
  } from "@mui/material";

  interface CheckboxProps {
    label: string;
    size?: "small" | "medium";
    checked: boolean;
    onChange: (event: React.ChangeEvent<HTMLInputElement>, checked: boolean) => void;
  }

  export default function Checkbox(props: CheckboxProps) {
    const { label, size, checked, onChange } = props;
    return (
      <FormControl>
        <FormControlLabel
          control={
            <MuiCheckbox
              size={size || "small"}
              sx={{color:'#80B8FF'}}
              checked={checked}
              onChange={onChange}
            />
          }
         
          label={label}
          sx={{ color: '#80B8FF' }}
        />
      </FormControl>
    );
  }
