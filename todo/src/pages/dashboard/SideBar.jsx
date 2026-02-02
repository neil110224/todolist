import * as React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import MuiAppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import mis from "../../assets/mis.png";
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Badge, Paper } from '@mui/material';
import { Outlet, Link } from 'react-router-dom';

const drawerWidth = 240;

const Main = styled('main')(({ theme }) => ({
  flexGrow: 1,
  padding: theme.spacing(3),
  marginLeft: drawerWidth,
  backgroundColor: '#f5f5f5',
  minHeight: '100vh',
  paddingTop: theme.spacing(10), // Add padding top to account for fixed AppBar
}));

const AppBar = styled(MuiAppBar)(({ theme }) => ({
  width: `calc(100% - ${drawerWidth}px)`,
  marginLeft: `${drawerWidth}px`,
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: 'center',
}));

function SideBar() {
  return (
    <Box sx={{ display: 'flex', bgcolor: '#080606' }}>
      <Main>
        {/* Removed <DrawerHeader /> here */}
        <Box 
          sx={{ 
            width: '100%', 
            maxWidth: 1200, 
            mx: 'auto', 
          }}
        >
          <Paper 
            elevation={0} 
            sx={{ 
              p: 4, 
              borderRadius: 2,
              backgroundColor: '#fff',
              minHeight: '70vh',
            }}
          >
            <Outlet />
          </Paper>
        </Box>
      </Main>
      <CssBaseline />
      <AppBar position="fixed" sx={{bgcolor: '#fff', boxShadow: 'none', borderBottom: '1px solid #e0e0e0'}}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{color: '#000', fontWeight: 600}}>
            Todo list
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          
          <Stack direction="row" spacing={2} sx={{ alignItems:'center',}}>
            <Badge badgeContent={2} color="primary">
              <NotificationsIcon sx={{ color: '#6e6b6b', }} />
            </Badge>
            <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
          </Stack>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            border: 'none',
            bgcolor: '#d8d8d8',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <DrawerHeader>
          <img
            src={mis}
            alt="MIS Logo"
            style={{
              width: 50,
              height: 'auto',
              objectFit: 'contain',
            }}
          />
          <Typography sx={{ ml: 1, fontWeight: 600 }}>MIS PROJECT</Typography>
        </DrawerHeader>
       
        <List>
          {[
            { label: 'Inbox', to: '/sidebar/inbox' },
            { label: 'Starred', to: '/sidebar/starred' },
            { label: 'Send email', to: '/sidebar/send-email' },
            { label: 'Drafts', to: '/sidebar/drafts' },
          ].map((item, index) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton component={Link} to={item.to}>
                <ListItemIcon>
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        
        <List>
          {[
            { label: 'All mail', to: '/sidebar/all-mail' },
            { label: 'Trash', to: '/sidebar/trash' },
            { label: 'Spam', to: '/sidebar/spam' },
          ].map((item, index) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton component={Link} to={item.to}>
                <ListItemIcon>
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        
      </Drawer>
      
    </Box>
  );
}

export default SideBar;