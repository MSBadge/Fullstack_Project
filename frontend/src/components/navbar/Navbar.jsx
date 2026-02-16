import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import Toolbar from '@mui/material/Toolbar';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import Menu from './Menu';
import logo from '../../assets/footboll.png'
import { useState } from 'react';
import ShortMenu from './ShortMenu';
import IconButton from '@mui/material/IconButton';

const drawerWidth = 240;
const shortdrawerWidth = 80;

export default function Navbar({content}) {

  const [isBigMenu, setBigMenu] = useState(false)

  const changeManu = () => {
    setBigMenu(!isBigMenu)
  }

  return (
    <Box sx={{ display: 'flex' }} >
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 , height:64, backgroundColor:"green"}} className='rounded-t-lg'>
        <Toolbar>
          <IconButton sx={{marginRight:2.5, color: 'white' }} onClick={changeManu}>
            {isBigMenu ? <MenuOpenIcon/> : <MenuIcon/>}
          </IconButton>
          <img src={logo} className='w-12 h-12 '/>
          <h1 className='ml-4 text-white text-4xl font-bold'>Football</h1>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: isBigMenu ? drawerWidth : shortdrawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: isBigMenu ? drawerWidth : shortdrawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        {isBigMenu ? <Menu/> : <ShortMenu/>}
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, mt:5 }} >
        {content}
      </Box>
    </Box>
  );
}
