import Button from "./Button";

import { Box, FormControl, FormHelperText, MenuItem, Select, Typography } from "@mui/material";
import Checkbox from "./CheckBox";
const Controls = {
  Button,
  Checkbox,
  Select
};


interface GraphSelectProps {
  name: string;
  label: string;
  placeholder?: string;
  value: any;
  size?: "small" | "medium";
  error?: string | null;
  onChange: (event: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<{ name?: string; value: unknown; }> | React.SyntheticEvent<Element, Event>, child?: React.ReactNode) => void;
  options: Array<{ id: string | number; title: string; value: any }>;
  startAdornment?: React.ReactNode;
  sx?: object;
  isTrue?: boolean;
  isPadding?: boolean;
}

export function GraphSelect(props: GraphSelectProps) {
  const {
    name, label, placeholder, value, size, error = null, onChange, options, startAdornment, sx, isTrue, isPadding
  } = props;
  return (
    <FormControl variant="outlined" {...(error && { error: true })} fullWidth>
      <Box position="relative">
        <Typography
          fontSize="12px"
          fontWeight="400"
          bgcolor="white"
          position="absolute"
          top="-7px"
          zIndex="100"
          left="16px"
          color={'black'}
          paddingX="2px"
        >
          {label}
        </Typography>
        <Select
          displayEmpty
          size={size || "small"}
          name={name}
          label={label}
          value={value}
          onChange={onChange}
          startAdornment={startAdornment}
          sx={{
            paddingLeft: isPadding ? "20px" : '',
            paddingTop: isTrue ? "8px" : '',
            paddingBottom: isTrue ? "8px" : '',
            fontWeight: 500,
            ...sx,
          }}
        >
          {placeholder && (
            <MenuItem value="" disabled>
              {placeholder}
            </MenuItem>
          )}
          {options?.map((item: any) => (
            <MenuItem key={item?.id} title={item?.title} value={item?.value}>
              {item?.title}
            </MenuItem>
          ))}
        </Select>
      </Box>
      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
}

export default Controls;
