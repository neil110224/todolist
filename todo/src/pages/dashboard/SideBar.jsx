import * as React from 'react';
import ListSubheader from '@mui/material/ListSubheader';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import DraftsIcon from '@mui/icons-material/Drafts';
import SendIcon from '@mui/icons-material/Send';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import StarBorder from '@mui/icons-material/StarBorder';
import { Box, IconButton, Tooltip } from '@mui/material';
import mis from '../../assets/mis.png';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import CameraFrontIcon from '@mui/icons-material/CameraFront';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import ListAltIcon from '@mui/icons-material/ListAlt';
import PersonIcon from '@mui/icons-material/Person';
import styles from './sidebar.module.scss';
import PeopleIcon from '@mui/icons-material/People';
import HomeIcon from '@mui/icons-material/Home';
import WebAssetIcon from '@mui/icons-material/WebAsset';
import GroupsIcon from '@mui/icons-material/Groups';


export default function NestedList({
  width = '100%',
  onToggleSidebar,
  isCollapsed,
  onSelectPage,
}) {
  const [openItem, setOpenItem] = React.useState(null);

  const handleToggle = (item) => {
    setOpenItem(prev => (prev === item ? null : item));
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
            <ListItemButton className={styles.listItem} sx={{ mt: 7, justifyContent: 'center' }} onClick={() => onSelectPage('HOME')}>
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <HomeIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

            <Tooltip title="ROLE" placement="right">
            <ListItemButton className={styles.listItem} sx={{ justifyContent: 'center' }} onClick={() => onSelectPage('ROLE')}> 
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <PersonIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

            <Tooltip title="USERS" placement="right">
            <ListItemButton className={styles.listItem} sx={{ justifyContent: 'center' }} onClick={() => onSelectPage('USERS')}>
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <PeopleIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="TEAM" placement="right">
            <ListItemButton className={styles.listItem} sx={{ justifyContent: 'center' }} onClick={() => onSelectPage('TEAM')}>
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <GroupsIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

        
          <Tooltip title="SDLC" placement="right">
            <ListItemButton className={styles.listItem} sx={{ justifyContent: 'center' }} onClick={() => onSelectPage('SDLC')}> 
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <LibraryBooksIcon />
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

           
          <ListItemButton className={styles.listItem} sx={{ mt: 7 }} onClick={() => onSelectPage('HOME')} >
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
            {openItem === 'MASTERLIST' ? <ExpandLess /> : <ExpandMore />}

          </ListItemButton>
          <Collapse in={openItem === 'MASTERLIST'} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton className={styles.listItem} onClick={() => onSelectPage('ROLE')}>
            <ListItemIcon className={styles.listItemIcon}>
              <PersonIcon />
            </ListItemIcon>
            <ListItemText primary="ROLE" className={styles.listItemText} />
          </ListItemButton>


          <ListItemButton className={styles.listItem} onClick={() => onSelectPage('USERS')}>
            <ListItemIcon className={styles.listItemIcon}>
              <PeopleIcon />
            </ListItemIcon>
            <ListItemText primary="USERS" className={styles.listItemText} />
          </ListItemButton>

          <ListItemButton className={styles.listItem} onClick={() => onSelectPage('TEAM')}>
            <ListItemIcon className={styles.listItemIcon}>
              <GroupsIcon />
            </ListItemIcon>
            <ListItemText primary="TEAM" className={styles.listItemText} />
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
            {openItem === 'SYSTEMS' ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openItem === 'SYSTEMS'} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton className={styles.nestedItem} onClick={() => onSelectPage('SDLC')}>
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