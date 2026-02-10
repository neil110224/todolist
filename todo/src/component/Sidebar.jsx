import * as React from 'react';
import ListSubheader from '@mui/material/ListSubheader';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { Box, IconButton, Tooltip } from '@mui/material';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import HomeIcon from '@mui/icons-material/Home';
import WebAssetIcon from '@mui/icons-material/WebAsset';
import GroupsIcon from '@mui/icons-material/Groups';
import mis from '../assets/mis.png';
import styles from './scss/sidebar.module.scss';
import LocationCityIcon from '@mui/icons-material/LocationCity';

export default function NestedList({
  width = '100%',
  onToggleSidebar,
  isCollapsed,
  onSelectPage,
}) {
  const [openItems, setOpenItems] = React.useState({}); // Track multiple open items
  const [activePage, setActivePage] = React.useState('HOME'); // Track active page

  const handleToggle = (item) => {
  setOpenItems(prev => ({
    ...prev,
    [item]: !prev[item]
  }));
};


  const handlePageClick = (page) => {
    setActivePage(page); // Set this page as active
    onSelectPage(page); // Call parent function
  };

  return (
    <Box sx={{ width, height: '100%', transition: 'width 0.3s ease' }}>
      {isCollapsed ? (
        // Collapsed sidebar - only icons
        <List className={styles.list}>
          <ListSubheader 
            component="div"
            sx={{
              bgcolor: '#f4f4f4',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '1rem 0',
              minHeight: '80px',
            }}
          >
            <Tooltip title="Expand sidebar" placement="right">
              <IconButton onClick={onToggleSidebar} size="small">
                <ArrowForwardIosIcon />
              </IconButton>
            </Tooltip>
          </ListSubheader>

          <Tooltip title="HOME" placement="right">
            <ListItemButton 
              className={`${styles.listItem} ${activePage === 'HOME' ? styles.active : ''}`} 
              sx={{ mt: 7, justifyContent: 'center' }} 
              onClick={() => handlePageClick('HOME')}
            >
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <HomeIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="ROLE" placement="right">
            <ListItemButton 
              className={`${styles.listItem} ${activePage === 'ROLE' ? styles.active : ''}`} 
              sx={{ justifyContent: 'center' }} 
              onClick={() => handlePageClick('ROLE')}
            > 
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <PersonIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="USERS" placement="right">
            <ListItemButton 
              className={`${styles.listItem} ${activePage === 'USERS' ? styles.active : ''}`} 
              sx={{ justifyContent: 'center' }} 
              onClick={() => handlePageClick('USERS')}
            >
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <PeopleIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="TEAM" placement="right">
            <ListItemButton 
              className={`${styles.listItem} ${activePage === 'TEAM' ? styles.active : ''}`} 
              sx={{ justifyContent: 'center' }} 
              onClick={() => handlePageClick('TEAM')}
            >
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <GroupsIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="SDLC" placement="right">
            <ListItemButton 
              className={`${styles.listItem} ${activePage === 'SDLC' ? styles.active : ''}`} 
              sx={{ justifyContent: 'center' }} 
              onClick={() => handlePageClick('SDLC')}
            > 
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <LibraryBooksIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

            <Tooltip title="CHARGING" placement="right">
            <ListItemButton 
              className={`${styles.listItem} ${activePage === 'CHARGING' ? styles.active : ''}`} 
              sx={{ justifyContent: 'center' }} 
              onClick={() => handlePageClick('CHARGING')}
            >
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <LocationCityIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

        </List>
      ) : (
        // Expanded sidebar - full content
        <List   
          className={styles.list}
          component="nav"
          aria-labelledby="nested-list-subheader"
          subheader={
            <ListSubheader 
              component="div" 
              id="nested-list-subheader" 
              className={styles.header}
              sx={{
                bgcolor: '#f4f4f4',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingRight: '0.5rem',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <img
                  src={mis}
                  alt="MIS Logo"
                  className={styles.logo}
                />
                <h3 className={styles.title}>TODO LIST</h3>
              </Box>

              <Tooltip title="Collapse sidebar">
                <IconButton onClick={onToggleSidebar} size="small">
                  <ArrowBackIosIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </ListSubheader>
          }
        >
          <ListItemButton 
            className={`${styles.listItem} ${activePage === 'HOME' ? styles.active : ''}`} 
            sx={{ mt: 7 }} 
            onClick={() => handlePageClick('HOME')}
          >
            <ListItemIcon className={styles.listItemIcon}>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="HOME" className={styles.listItemText} />
          </ListItemButton>

          <ListItemButton 
            onClick={() => handleToggle('MASTERLIST')}
            className={styles.listItem}
          >
            <ListItemIcon className={styles.listItemIcon}>
              <LibraryBooksIcon />
            </ListItemIcon>
            <ListItemText primary="MASTERLIST" className={styles.listItemText} />  
            {openItems ['MASTERLIST'] ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <Collapse in={openItems['MASTERLIST']} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton 
                className={`${styles.listItem} ${activePage === 'ROLE' ? styles.active : ''}`} 
                onClick={() => handlePageClick('ROLE')}
              >
                <ListItemIcon className={styles.listItemIcon}>
                  <PersonIcon />
                </ListItemIcon>
                <ListItemText primary="ROLE" className={styles.listItemText} />
              </ListItemButton>

              <ListItemButton 
                className={`${styles.listItem} ${activePage === 'USERS' ? styles.active : ''}`} 
                onClick={() => handlePageClick('USERS')}
              >
                <ListItemIcon className={styles.listItemIcon}>
                  <PeopleIcon />
                </ListItemIcon>
                <ListItemText primary="USERS" className={styles.listItemText} />
              </ListItemButton>

              <ListItemButton 
                className={`${styles.listItem} ${activePage === 'TEAM' ? styles.active : ''}`} 
                onClick={() => handlePageClick('TEAM')}
              >
                <ListItemIcon className={styles.listItemIcon}>
                  <GroupsIcon />
                </ListItemIcon>
                <ListItemText primary="TEAM" className={styles.listItemText} />
              </ListItemButton>

              <ListItemButton 
                className={`${styles.listItem} ${activePage === 'CHARGING' ? styles.active : ''}`} 
                onClick={() => handlePageClick('CHARGING')}
              >
                <ListItemIcon className={styles.listItemIcon}>
                  <LocationCityIcon />
                </ListItemIcon>
                <ListItemText primary="CHARGING" className={styles.listItemText} />
              </ListItemButton>
            </List>
          </Collapse>

          <ListItemButton 
            onClick={() => handleToggle('SYSTEMS')}
            className={styles.listItem}
          >
            <ListItemIcon className={styles.listItemIcon}>
              <WebAssetIcon />
            </ListItemIcon>
            <ListItemText primary="SYSTEMS" className={styles.listItemText} />  
            {openItems['SYSTEMS'] ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <Collapse in={openItems['SYSTEMS']} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton 
                className={`${styles.nestedItem} ${activePage === 'SDLC' ? styles.active : ''}`} 
                onClick={() => handlePageClick('SDLC')}
              >
                <ListItemIcon className={styles.listItemIcon}>
                  <LibraryBooksIcon />
                </ListItemIcon>
                <ListItemText primary="SDLC" className={styles.listItemText} />
              </ListItemButton>
            </List>
          </Collapse>
        </List>
      )}
    </Box>
  );
}