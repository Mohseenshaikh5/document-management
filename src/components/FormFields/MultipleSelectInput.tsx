import React from "react";
import { Controller } from "react-hook-form";
import { TextField, MenuItem, Chip, Box } from "@mui/material";

interface Option {
  label: string;
  value: string | number;
}

interface FormInputProps {
  name: string;
  control: any;
  label: string;
  rules?: any;
  type?: string;
  select?: boolean;
  options?: Option[];
  multiple?: boolean;
  fullWidth?: boolean;
}

const MultipleSelector: React.FC<FormInputProps> = ({
  name,
  control,
  label,
  rules,
  type = "text",
  select = false,
  options = [],
  multiple = false,
  fullWidth = true,
  ...rest
}) => {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState: { error } }) => (
        <TextField
          {...rest}
          {...field} // spread field last to avoid duplicate prop errors
          label={label}
          type={type}
          select={select}
          error={!!error}
          helperText={error?.message}
          fullWidth={fullWidth}
          SelectProps={
            select
              ? {
                  multiple,
                  value: field.value || [],
                  onChange: (event) => field.onChange(event.target.value),
                  renderValue: (selected: any) => (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                      {Array.isArray(selected) &&
                        selected.map((value) => {
                          const option = options.find((o) => o.value === value);
                          return (
                            <Chip
                              key={value}
                              label={option?.label || value}
                              size="small"
                            />
                          );
                        })}
                    </Box>
                  ),
                }
              : undefined
          }
        >
          {select &&
            options.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
        </TextField>
      )}
    />
  );
};

export default MultipleSelector;
