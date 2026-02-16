import * as React from 'react';
import { useTheme } from '@mui/material/styles';
import Box from '@mui/material/Box';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import Chip from '@mui/material/Chip';
import FormHelperText from '@mui/material/FormHelperText';



export default function MultiSelectForm({label, options, value, name, onChange, onBlur, error, helperText}) {
  const safeValue = Array.isArray(value) ? value : (value === undefined || value === null ? [] : [value]);


  return (
    <div>
      <FormControl className='w-50' error={error}>
        <InputLabel id="demo-multiple-chip-label">{label}</InputLabel>
        <Select
          labelId="demo-multiple-chip-label"
          id="demo-multiple-chip"
          multiple
          value={safeValue}
          name={name}
          onChange={onChange}
          onBlur={onBlur}
          
          input={<OutlinedInput id="select-multiple-chip" label={label} />}
          renderValue={(selected) => (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {selected.map((value) => (
                <Chip key={value} label={options.find(option => option.id === value)?.name || value} />
              ))}
            </Box>
          )}
        >
          {options.map((opetion) => (
            <MenuItem
              key={opetion.id}
              value={opetion.id}
            >
              {opetion.name}
            </MenuItem>
          ))}
        </Select>
        {error && <FormHelperText>{helperText}</FormHelperText>}
      </FormControl>
    </div>
  );
}
