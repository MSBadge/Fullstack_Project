import { Box } from '@mui/material'
import Button from '@mui/material/Button';
import MessageForm from "./form/MessageForm";
import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from 'react';
import AxiosInstance from "./Axios"




export const Delete = () => {
  const [myData, setMyData] = useState({
    name: '',
    city: '',
    league: '',
    contry: '',
    attndance: 0,
    charecteristic: [],
    description: '',
  });

  const [message, setMessage] = useState('');
  const MyParameter = useParams();
  const MyId = MyParameter.id;
  const navigate = useNavigate();


  const deleteRecord = (e) => {
    e.preventDefault();
    try {
      AxiosInstance.delete(`/footballclubs/${MyId}/`)
      navigate('/');
      setMessage(
        <MessageForm messageText="Club deleted successfully!" />
      )
    } catch (error) {
      console.error('Error deleting record:', error);
    }
  }

  const getData = async () => {
    try {
      const response4 = await AxiosInstance.get(`/footballclubs/${MyId}/`);
      setMyData(response4.data);

    } catch (error) {
      console.error('Error fetching data:', error);
    }
    
  };

  onSubmit: async (values) => {
    try {
      const data = await AxiosInstance.put(`/footballclubs/${MyId}/`, values)
      setMessage(
        <MessageForm messageText="Club Updated successfully!" />
      )
      setTimeout(() => {
        navigate('/');
      }, 3000);
      
    } catch (error) {
      console.error('Error:', error.response?.data || error.message)
      alert('Error updating club. Check console for details.')
    }
  }

  useEffect(() => {
    getData();
  }, []);
  
  return (
    <>
    <form onSubmit={deleteRecord}>
        <Box className=" bg-red-300  py-2 my-3 rounded-lg" >
        <h3 className=' text-2xl ml-6'>Delete club?</h3>
        </Box>
        {message}
        <Box className="flex justify-center mt-5 bg-blue-400 p-5 rounded-lg container-lg h-full">
          <Box className=" justify-center bg-yellow-100 p-4 rounded-lg">
            <p className='text-lg font-bold mb-5 '>Are you sure you want to delete <span className="text-red-600">{myData.name}</span> club? </p>
            <Button variant="contained" color="error" type="submit" className="w-lg ">Delete</Button>
          </Box>
        </Box>
      </form>
    </>
  )
}
