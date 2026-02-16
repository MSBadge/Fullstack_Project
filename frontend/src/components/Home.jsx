import AxiosInstance from "./Axios"
import { useState, useEffect, useMemo } from "react";
import { MaterialReactTable } from 'material-react-table'
import { Box, Chip, IconButton, Typography } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link } from "react-router";




export const Home = () => {

  const [myData, setMyData] = useState([]);

  const getData = async () => {
    try {
      const response1 = await AxiosInstance.get('/footballclubs/');
      setMyData(response1.data);


    } catch (error) {
      console.error('Error fetching data:', error);
    }
    
  };

  useEffect(() => {
    getData();
  }, []);


  const columns = useMemo(() => [
    {
      accessorKey: 'name',
      header: 'Name',
    },
    {
      accessorKey: 'country_details.name',
      header: 'Country',
    },
    {
      accessorKey: 'league_details.name',
      header: 'League',
    },
    {
      accessorKey: 'city',
      header: 'City',
    },
    {
      accessorKey: 'attndance',
      header: 'Attendance',
    },
    {
      accessorKey: 'characteristic_names',
      header: 'Characteristics',
      Cell: ({ cell }) => {
        const vals = cell.getValue() ?? [];
        return (
          <div className="flex flex-wrap gap-2">
            {vals.map((char, index) => (
              <Chip
                key={char?.id ?? index}
                label={typeof char === 'object' ? char?.name ?? '' : char}
              />
            ))}
          </div>
        );
      },
    },
  
    {
    accessorKey: 'description',
    header : 'Description',
    },
])


  return (
    <>
    <div className=' bg-blue-300 p-2 rounded-lg my-4'>
        <h1 className='text-2xl mx-6'>List of Football Clubs.</h1>
    </div>
    <div>
      <p className="text-justify mb-4 bg-orange-200 p-4 rounded-lg">
        Association football, more commonly known as football, or, in some countries, soccer, is a team sport played between two teams of 11 players who almost exclusively use their feet to propel a ball around a pitch.
      </p>
    </div>
    <div className='bg-yellow-100 p-4 rounded-lg'>

      <MaterialReactTable  columns={columns} data={myData} enableRowActions={true} renderRowActions={({row}) => (
        <Box>
          <IconButton component = {Link} to = {`/edit/${row.original.id}`}>
            <EditIcon color="primary" className="cursor-pointer" />
          </IconButton>
          <IconButton component = {Link} to = {`/delete/${row.original.id}`}>
            <DeleteIcon color="error" className="cursor-pointer" />
          </IconButton>
          
        </Box>
      )}/>

    </div>



    </>
  )
}
