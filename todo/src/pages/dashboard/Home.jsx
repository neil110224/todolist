import { Avatar, AvatarGroup, Box, Button, IconButton } from '@mui/material';
import React from 'react'
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import reindeer from "../../assets/reindeer.jpg";

const Home = () => {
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
note or the todo list

<IconButton sx={{
  position: 'absolute',
    top: 8,
    right: 8,
    cursor: 'pointer',
}}>
{/* the pencil/ edit icon */}
<EditIcon/>
</IconButton>

</Box>

{/* Profiles avatar */}
<Box sx={{
  display:'flex',
  justifyContent:'flex-start',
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
    </Box>

    </Box>
    
    


  </Box>

  
  )
}

export default Home;
