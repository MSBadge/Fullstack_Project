import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import FormHelperText from '@mui/material/FormHelperText';


export default function SelectForm({label, options, value, name, onChange, onBlur, error, helperText}) {
  const safeValue = value === undefined || value === null ? '' : value;

  return (
      <FormControl className='w-50' error={error}>
        <InputLabel id="demo-simple-select-label">{label}</InputLabel>
        <Select
          labelId="demo-simple-select-label"
          id="demo-simple-select"
          label={label}
          value={safeValue}
          name={name}
          onChange={onChange}
          onBlur={onBlur}
        >
          {
            options.map((option) => (
              <MenuItem key={option.id} value={option.id}>{option.name}</MenuItem>  
            ))
          }
          
        </Select>
        {error && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
  );
}
