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
import styles from './NestedList.module.scss';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export default function NestedList({ width = '100%', onToggleSidebar, isCollapsed }) {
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

          <Tooltip title="Sent mail" placement="right">
            <ListItemButton className={styles.listItem} sx={{ mt: 7, justifyContent: 'center' }}>
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <SendIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="Drafts" placement="right">
            <ListItemButton className={styles.listItem} sx={{ justifyContent: 'center' }}>
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <DraftsIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="Bookmark" placement="right">
            <ListItemButton className={styles.listItem} sx={{ justifyContent: 'center' }}>
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <BookmarkIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="Inbox" placement="right">
            <ListItemButton className={styles.listItem} sx={{ justifyContent: 'center' }}>
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <InboxIcon />
              </ListItemIcon>
            </ListItemButton>
          </Tooltip>

          <Tooltip title="Photos" placement="right">
            <ListItemButton className={styles.listItem} sx={{ justifyContent: 'center' }}>
              <ListItemIcon sx={{ minWidth: 'auto' }}>
                <CameraAltIcon />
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
          <ListItemButton className={styles.listItem} sx={{ mt: 7 }}>
            <ListItemIcon className={styles.listItemIcon}>
              <SendIcon />
            </ListItemIcon>
            <ListItemText primary="Sent mail" className={styles.listItemText} />
          </ListItemButton>

          <ListItemButton className={styles.listItem}>
            <ListItemIcon className={styles.listItemIcon}>
              <DraftsIcon />
            </ListItemIcon>
            <ListItemText primary="Drafts" className={styles.listItemText} />
          </ListItemButton>

          <ListItemButton className={styles.listItem}>
            <ListItemIcon className={styles.listItemIcon}>
              <BookmarkIcon />
            </ListItemIcon>
            <ListItemText primary="BookMark" className={styles.listItemText} />
          </ListItemButton>

          <ListItemButton 
            onClick={() => handleToggle('inbox')}
            className={styles.listItem}
          >
            <ListItemIcon className={styles.listItemIcon}>
              <InboxIcon />
            </ListItemIcon>
            <ListItemText primary="Inbox" className={styles.listItemText} />
            {openItem === 'inbox' ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openItem === 'inbox'} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton className={styles.nestedItem}>
                <ListItemIcon className={styles.listItemIcon}>
                  <StarBorder />
                </ListItemIcon>
                <ListItemText primary="Starred" className={styles.listItemText} />
              </ListItemButton>
            </List>
          </Collapse>

          <ListItemButton 
            onClick={() => handleToggle('photos')}
            className={styles.listItem}
          >
            <ListItemIcon className={styles.listItemIcon}>
              <CameraAltIcon />
            </ListItemIcon>
            <ListItemText primary="Photos" className={styles.listItemText} />
            {openItem === 'photos' ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Collapse in={openItem === 'photos'} timeout="auto" unmountOnExit >
            <List component="div" disablePadding>
              <ListItemButton className={styles.nestedItem} sx={{
                bgcolor:'#e9e7e7',
              }}>
                <ListItemIcon className={styles.listItemIcon}>
                  <CameraFrontIcon />
                </ListItemIcon>
                <ListItemText primary="Front Camera" className={styles.listItemText} />
              </ListItemButton>
            </List>
          </Collapse>
        </List>
      )}
    </Box>
  );
}