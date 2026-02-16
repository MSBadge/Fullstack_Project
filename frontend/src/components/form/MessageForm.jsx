import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

export default function MessageForm({messageText}) {
  return (
    <>
    <Box className="my-4" >
        <Typography className='border rounded p-2 bg-green-200'>
            {messageText}
        </Typography>
    </Box>
    </>
  );
}
