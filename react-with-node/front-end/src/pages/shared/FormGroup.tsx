import { Autocomplete, TextField } from "@mui/material"

const arr = [
  {
    key: 1,
    value: 'test'
  }
]

export const FormGroup = () => {
  return (
    <Autocomplete
      disablePortal
      options={arr}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Movie" />}
    />
  )
}
