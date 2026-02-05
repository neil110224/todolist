import { Avatar, Box, Button, IconButton, InputAdornment, TextField, Typography, Menu, MenuItem } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import React, { useState } from 'react'
import NestedList from './sidebar';
import Role from './role';
import Users from './Users';
import Team from './Team';
import SDLC from './SDLC';
import Home from './Home';
import { useSelector, useDispatch } from "react-redux";
import { logout, selectCurrentUser } from "../../features/api/slice/authSlice";
import { useNavigate } from 'react-router-dom';


const Content = () => {

const user = useSelector(selectCurrentUser);
const firstName = user?.first_name;
const dispatch = useDispatch();
const navigate = useNavigate();

  
  const [activePage, setActivePage] = useState('HOME');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleAvatarClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChangeProfile = () => {
    // Add your change profile logic here
    console.log('Change profile clicked...');
    handleClose();
    // You might want to navigate to a profile page or open a modal
    // navigate('/profile');
  };

  
const handleLogout = () => {
  // Clear authentication data
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  sessionStorage.clear();
  
  // Clear Redux state
  // dispatch(logout()); // Comment this out for now
  
  handleClose();
  
  // Force redirect to login page
  window.location.replace('http://localhost:5173');
};

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(prev => !prev);
  };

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
    <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Sidebar */}
      <Box sx={{ 
        bgcolor: '#f4f4f4',
        display: 'flex',
        height: '100vh',
        width: isSidebarCollapsed ? '70px' : '250px',
        transition: 'width 0.3s ease',
        justifyContent: 'center',
        alignItems: 'center',
        flexShrink: 0,
      }}>
        <NestedList 
          width="100%" 
          onToggleSidebar={handleToggleSidebar}
          isCollapsed={isSidebarCollapsed}
          onSelectPage={setActivePage}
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
        overflow: 'hidden',
        minWidth: 0,
      }}>
        {/* Top Bar */}
        <Box sx={{
          bgcolor: '#f4f4f4',
          height: '60px',
          minHeight: '60px',
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingRight: 0,
          flexShrink: 0,
        }}>
          
          <Typography sx={{ mr: 2 }}>
            {firstName}
          </Typography>

          <Avatar
            alt="Travis Howard" 
            sizes='small'
            src="/static/images/avatar/2.jpg" 
            sx={{ mr: 4, cursor: 'pointer' }}
            onClick={handleAvatarClick}
          />

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          >
            <MenuItem onClick={handleChangeProfile}>
              <PersonIcon sx={{ mr: 1 }} />
              Change Profile
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>

        {/* This is the top of the content */}
        <Box sx={{
          bgcolor: '#ffffff',
          display: 'flex',
          height: '80px',
          minHeight: '80px',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 2rem', 
          borderRadius: '10px 10px 0 0',
          borderBottom: 1, 
          borderColor: '#9e9d9d',
          flexShrink: 0,
        }}>

          {/* Active Page Name */}
            <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 0.5 }}>
              {activePage.toUpperCase()}
            </Typography>

          {/* Search and Button - Right Side */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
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
          overflow: 'auto',
          minHeight: 0,
        }}>
          
          {activePage === 'HOME' && <Home />}
          {activePage === 'ROLE' && <Role />}
          {activePage === 'USERS' && <Users />}
          {activePage === 'TEAM' && <Team />}
          {activePage === 'SDLC' && <SDLC />}
        </Box>
      </Box>
    </Box>
  )
}

export default Content;