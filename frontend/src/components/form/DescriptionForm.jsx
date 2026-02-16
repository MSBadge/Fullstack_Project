import TextField from '@mui/material/TextField';

export default function DescriptionForm({label, rows, value, name, onChange, onBlur, error, helperText}) {
  return (

      <div>
        <TextField
          id="outlined-multiline-static"
          label={label}
          multiline
          rows={rows}
          placeholder='Description'
          value={value}
          name={name}
          onChange={onChange}
          onBlur={onBlur}
          error={error}
          helperText={error ? helperText : ''}
        />
      </div>
  );
}
