import { Avatar, Box, Button, IconButton, InputAdornment, TextField, Typography } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import React, { useState } from 'react'
import NestedList from './sidebar';
import ProductsList from './Content';


const Practice = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(prev => !prev);
  };

  // Get current date and time
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const formattedTime = currentDate.toLocaleTimeString('en-PH', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>  {/* Added overflow: hidden */}
      {/* Sidebar */}
      <Box sx={{ 
        bgcolor: '#f4f4f4',
        display: 'flex',
        height: '100vh',
        width: isSidebarCollapsed ? '70px' : '250px',
        transition: 'width 0.3s ease',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,  // Prevents sidebar from shrinking
      }}>
        <NestedList 
          width="100%" 
          onToggleSidebar={handleToggleSidebar}
          isCollapsed={isSidebarCollapsed}
        />
      </Box>

      {/* Main Content */}
      <Box sx={{ 
        flexGrow: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        bgcolor: '#eeeded', 
        marginRight: 5,
        borderRadius: 2,
        overflow: 'hidden',  // Prevents content from overflowing
        minWidth: 0,  // Allows flex items to shrink below content size
      }}>
        {/* Top Bar */}
        <Box sx={{
          bgcolor: '#f4f4f4',
          height: '60px',
          minHeight: '60px',  // Ensures fixed height
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingRight: 0,
          flexShrink: 0,  // Prevents from shrinking
        }}>
          {/* <IconButton>
          <NotificationsIcon sx={{ fontSize: 28, mr: 2, color: '#adacac' }} />
          </IconButton> */}
          <p>SHAMPOO D KALBO</p>
          <Avatar
            alt="Travis Howard" 
            sizes='small'
            src="/static/images/avatar/2.jpg" 
            sx={{ mr: 4 }}
          />
        </Box>

        {/* This is the top of the content */}
        <Box sx={{
          bgcolor: '#ffffff',
          display: 'flex',
          height: '80px',
          minHeight: '80px',  // Ensures fixed height
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 2rem', 
          borderRadius: '10px 10px 0 0',
          borderBottom: 1, 
          borderColor: '#9e9d9d',  // Changed from color to borderColor
          flexShrink: 0,  // Prevents from shrinking
        }}>
          {/* Date and Time - Left Side */}
          <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography variant="body1" sx={{ fontWeight: 600, color: '#333' }}>
              {formattedDate}
            </Typography>
            <Typography variant="body2" sx={{ color: '#666' }}>
              {formattedTime}
            </Typography>
          </Box>

          {/* Search and Button - Right Side */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            {/* <TextField 
              id="standard-basic" 
              label="Search" 
              variant="standard" 
              InputProps={{
                endAdornment: ( 
                  <InputAdornment position='end'>
                    <SearchIcon />
                  </InputAdornment>
                ),
              }} 
            /> */}
            <Button variant="contained" startIcon={<AddIcon />}>
              Add new list
            </Button>
          </Box>
        </Box>

        {/* This is the Content place */}
        <Box sx={{
          bgcolor: '#ffffff',
          flexGrow: 1,
          padding: 2,
          overflow: 'auto',  // Allows scrolling if content is too large
          minHeight: 0,  // Allows flex item to shrink
        }}>
          <ProductsList/>
        </Box>
      </Box>
    </Box>
  )
}

export default Practice