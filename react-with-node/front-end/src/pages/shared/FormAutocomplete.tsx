import { Autocomplete, TextField } from "@mui/material";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from "react-hook-form";

type Option = {
  key: number;
  value: string;
};

type AutocompleteProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label: string;
  options: Option[];
  rules?: RegisterOptions<T>;
  disabled?: boolean;
  getOptionLabel?: (option: Option) => string;
  isOptionEqualToValue?: (option: Option, value: Option) => boolean;
};

function FormAutocomplete<T extends FieldValues>({
  name,
  control,
  label,
  options,
  rules,
  disabled,
  getOptionLabel = (option) => option.value,
  isOptionEqualToValue = (option, value) =>
    option.key === value.key,
}: AutocompleteProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <Autocomplete
          options={options}
          value={field.value}
          onChange={(_, value) => field.onChange(value)}
          disabled={disabled}
          getOptionLabel={getOptionLabel}
          isOptionEqualToValue={isOptionEqualToValue}
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      )}
    />
  );
}

export default FormAutocomplete;
