import { useEffect, useState } from "react";
import AxiosInstance from "./Axios"
import Box from '@mui/material/Box';
import TextForm from "./form/TextForm";
import SelectForm from "./form/SelectForm";
import MultiSelectForm from "./form/MultiSelectForm";
import DescriptionForm from "./form/DescriptionForm";
import Button from '@mui/material/Button';
import { useFormik } from "formik";
import * as Yup from 'yup';
import MessageForm from "./form/MessageForm";
import { useNavigate } from "react-router";



export const Create = () => {

  const [country, setCountry] = useState([]);
  const [league, setLeague] = useState([]);
  const [characteristics, setCharacteristics] = useState([]);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();


  const validationSchema = Yup.object({
    name: Yup.string("This name must be a string").required('Club name is required'),
    city: Yup.string().required('City is required'),
    league: Yup.string().required('League is required'),
    contry: Yup.string().required('Country is required'),
    attndance: Yup.number('Attendance must be a number').required('Attendance is required').positive('Attendance must be positive').integer('Attendance must be an integer'),
    charecteristic: Yup.array().min(1, 'At least one characteristic is required'),
    description: Yup.string().required('Description is required'),
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      city: '',
      league: '',
      contry: '',
      attndance: '',
      charecteristic: [],
      description: '',
    },
    validationSchema: validationSchema,

    onSubmit: async (values) => {
      try {
        const data = await AxiosInstance.post('/footballclubs/', values)
        formik.resetForm()
        setTimeout(() => {
          navigate('/');
        }, 1000);
        setMessage(
          <MessageForm messageText="Club created successfully!" />
        )
        
      } catch (error) {
        console.error('Error:', error.response?.data || error.message)
        alert('Error creating club. Check console for details.')
      }
    }

  });

  const getData = async () => {
    try {
      const response1 = await AxiosInstance.get('/countries/');
      setCountry(response1.data);

      const response2 = await AxiosInstance.get('/leagues/');
      setLeague(response2.data);

      const response3 = await AxiosInstance.get('/characteristics/');
      setCharacteristics(response3.data);

    } catch (error) {
      console.error('Error fetching data:', error);
    }
    
  };

  useEffect(() => {
    getData();
  }, []);




  return (
    <>
    <form onSubmit={formik.handleSubmit} className="w-full">
      <Box className=" bg-amber-300 py-2 my-3 rounded-lg" >
        <h3 className="mx-6 text-2xl ">Create Clubes</h3>
      </Box>

      {message}

      <Box className=" bg-yellow-100 p-4 rounded-lg" >

        <Box className="flex mr-0 justify-self-start ">
          <div className="">
          <Box className="grid grid-cols-3 gap-4 my-2">
            <Box>
            <TextForm 
            label="Club Name"
            value={formik.values.name}
            name="name"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && Boolean(formik.errors.name)}
            helperText={formik.touched.name && formik.errors.name}
            />
            </Box>

            <Box className="">
              <TextForm 
              label="City" 
              value={formik.values.city} 
              name="city" 
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}
              error={formik.touched.city && Boolean(formik.errors.city)}
              helperText={formik.touched.city && formik.errors.city}
            />
            </Box>

            <Box className="">
              <SelectForm 
              label="League"
              options={league}
              className=" w-100" 
              value={formik.values.league}
              name="league"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.league && Boolean(formik.errors.league)}
              helperText={formik.touched.league && formik.errors.league}
            />
            </Box>
            
          </Box>


          
          <Box className="grid grid-cols-3 gap-4 my-2">
            <Box className="">
              <SelectForm 
              label="Country"
              options={country}
              value={formik.values.contry}
              name="contry"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.contry && Boolean(formik.errors.contry)}
              helperText={formik.touched.contry && formik.errors.contry}
            />
            </Box>

            <Box className="">
              <TextForm 
              label="Attendance"
              value={formik.values.attndance}
              name="attndance"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.attndance && Boolean(formik.errors.attndance)}
              helperText={formik.touched.attndance && formik.errors.attndance}
            />
            </Box>

            <Box className="">
              <MultiSelectForm 
              label="Characteristics"
              options={characteristics}
              value={formik.values.charecteristic}
              name="charecteristic"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.charecteristic && Boolean(formik.errors.charecteristic)}
              helperText={formik.touched.charecteristic && formik.errors.charecteristic}
            />
            </Box>
          </Box>
          </div>
          <Box className="my-2 flex justify-center w-100 ">
              <DescriptionForm 
              
              label="Description"
              rows={4}
              value={formik.values.description}
              name="description"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.description && Boolean(formik.errors.description)}
              helperText={formik.touched.description && formik.errors.description}
              />
          </Box>
        
        </Box>
        <Box className="flex justify-center">
          <Button variant="contained" color="success" type="submit" className="w-lg ">Submit</Button>
        </Box>
      </Box>
      </form>
    </>
  )
}