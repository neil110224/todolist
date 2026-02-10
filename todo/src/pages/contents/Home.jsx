import { Avatar, AvatarGroup, Box, Button, IconButton, TextField } from '@mui/material';
import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CloseIcon from '@mui/icons-material/Close';
import reindeer from "../../assets/reindeer.jpg";


const Home = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [noteText, setNoteText] = useState('note or the todo list');

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setIsEditing(false);
    // You can add logic here to save to backend/database
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Optionally reset to original text
  };

  return (
   <Box sx={{
    display:'flex',
    alignItems:'flex-start',
    justifyContent:'space-evenly',
    flexWrap: 'wrap',
    margin:2,
    gap:5,
    }}>

 
    <Box sx={{bgcolor:'#f1f1f1',
      display:'flex',
      width: '350px',
      minHeight: '70vh',
      height:'auto',
      flexDirection:'column',
      borderRadius:3,
      boxShadow: '10px 16px 15px rgba(3, 2, 2, 0.15)',
      }} >
      <Box sx={{
        bgcolor: '#e9e9e9',
        borderRadius: '20px 20px 0 0',
        height:'50px',
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
      }}>
      NAME OF THE SYSTEM
      </Box>

      {/* this is the button add */}
      <Button sx={{
          bgcolor:'#4475be',
          color: '#ffff',
          margin:2,
      }} > 
        <AddIcon/> 
      </Button>

      <Box sx={{
        bgcolor:'#dfdfdf',
        margin:'0 20px 0 20px',
        padding:1,
        minHeight:'40vh',
        borderRadius:2,
        position: 'relative',
      }}>
        {isEditing ? (
          <TextField
            fullWidth
            multiline
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            variant="standard"
            sx={{
              '& .MuiInputBase-root': {
                fontSize: 'inherit',
                fontFamily: 'inherit',
              },
              '& .MuiInput-underline:before': {
                borderBottom: 'none',
              },
              '& .MuiInput-underline:after': {
                borderBottom: 'none',
              },
            }}
            autoFocus
          />
        ) : (
          <Box sx={{ whiteSpace: 'pre-wrap' }}>
            {noteText}
          </Box>
        )}

        <IconButton 
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            cursor: 'pointer',
          }}
          onClick={handleEdit}
        >
          <EditIcon/>
        </IconButton>
      </Box>

      {/* Profiles avatar */}
      <Box sx={{
        display:'flex',
        justifyContent: isEditing ? 'space-between' : 'flex-start',
        alignItems: 'center',
        margin:2,
      }}>
        <AvatarGroup max={5}>
          <Avatar> 
            <AddIcon/> 
          </Avatar>
          <Avatar alt="Remy Sharp" src={reindeer} />
          <Avatar alt="Travis Howard" src={reindeer} />
          <Avatar alt="Cindy Baker" src={reindeer} />
          <Avatar alt="Agnes Walker" src={reindeer} />
        </AvatarGroup>

        {/* Save and Cancel buttons - only show when editing */}
        {isEditing && (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton 
              onClick={handleSave}
              sx={{
                bgcolor: '#4caf50',
                color: 'white',
                '&:hover': {
                  bgcolor: '#45a049',
                }
              }}
              size="small"
            >
              <SaveIcon fontSize="small" />
            </IconButton>
            <IconButton 
              onClick={handleCancel}
              sx={{
                bgcolor: '#f44336',
                color: 'white',
                '&:hover': {
                  bgcolor: '#da190b',
                }
              }}
              size="small"
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Box>
    </Box>
  </Box>
  )
}

export default Home;