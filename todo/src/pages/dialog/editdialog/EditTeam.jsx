import { 
  Box, 
  List,
  ListItem, 
  ListItemText,
  Typography, 
  Button, 
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Chip,
  Stack,
  Autocomplete
} from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon, PersonAdd as PersonAddIcon } from '@mui/icons-material';
import React, { useState, useEffect } from 'react';
import { useGetUsersQuery } from '../../../features/api/user/userApi';
import { 
  useUpdateTeamMutation, 
  useAddTeamMemberMutation, 
  useRemoveTeamMemberMutation 
} from '../../../features/api/team/teamApi';

const EditTeam = ({ open, onClose, team }) => {
  const { data: usersData } = useGetUsersQuery();
  const [updateTeam] = useUpdateTeamMutation();
  const [addTeamMember] = useAddTeamMemberMutation();
  const [removeTeamMember] = useRemoveTeamMemberMutation();
  
  const [editNameDialogOpen, setEditNameDialogOpen] = useState(false);
  const [addMemberDialogOpen, setAddMemberDialogOpen] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentTeam, setCurrentTeam] = useState(null);

  // Set the current team when dialog opens - CRITICAL FIX
  useEffect(() => {
    if (open && team) {
      // Create a fresh copy of the team object
      setCurrentTeam({
        id: team.id,
        name: team.name,
        members: [...(team.members || [])]
      });
      setTeamName(team.name);
    } else if (!open) {
      // Reset when dialog closes
      setCurrentTeam(null);
      setTeamName('');
    }
  }, [open, team]);

  if (!open || !currentTeam) return null;

  const users = Array.isArray(usersData?.data)
    ? usersData.data
    : Array.isArray(usersData)
    ? usersData
    : [];

  // Open edit team name dialog
  const handleEditTeamName = () => {
    setEditNameDialogOpen(true);
  };

  // Save team name
  const handleSaveTeamName = async () => {
    try {
      await updateTeam({
        id: currentTeam.id,
        name: teamName
      }).unwrap();
      
      // Update local state
      setCurrentTeam({ ...currentTeam, name: teamName });
      setEditNameDialogOpen(false);
      
      console.log('Team name updated successfully');
    } catch (error) {
      console.error('Failed to update team:', error);
      alert('Failed to update team name');
    }
  };

  // Open add member dialog
  const handleOpenAddMember = () => {
    setSelectedUser(null);
    setAddMemberDialogOpen(true);
  };

  // Add member to team
  const handleAddMember = async () => {
    if (!selectedUser) return;
    
    try {
      await addTeamMember({
        teamId: currentTeam.id,
        userId: selectedUser.id
      }).unwrap();
      
      setAddMemberDialogOpen(false);
      setSelectedUser(null);
      
      console.log('Member added successfully');
    } catch (error) {
      console.error('Failed to add member:', error);
      alert('Failed to add member to team');
    }
  };

  // Remove member from team
  const handleRemoveMember = async (memberId) => {
    if (window.confirm('Are you sure you want to remove this member?')) {
      try {
        await removeTeamMember({
          teamId: currentTeam.id,
          memberId: memberId
        }).unwrap();
        
        console.log('Member removed successfully');
      } catch (error) {
        console.error('Failed to remove member:', error);
        alert('Failed to remove member from team');
      }
    }
  };

  // Filter users that are not already in the team
  const getAvailableUsers = () => {
    const teamMemberIds = currentTeam.members?.map(m => m.id) || [];
    return users.filter(user => !teamMemberIds.includes(user.id));
  };

  return (
    <>
      {/* Main Edit Team Dialog */}
      <Dialog 
        open={open} 
        onClose={onClose} 
        maxWidth="sm" 
        fullWidth
        key={currentTeam.id} // ← Force re-render when team changes
      >
        <DialogTitle>Edit Team: {currentTeam.name}</DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            {/* Team Name Section */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              mb: 3,
              p: 2,
              border: '1px solid #ddd',
              borderRadius: 2
            }}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Team Name
                </Typography>
                <Typography variant="h6">
                  {currentTeam.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  ID: {currentTeam.id}
                </Typography>
              </Box>
              <IconButton
                color="primary"
                onClick={handleEditTeamName}
                title="Edit team name"
              >
                <EditIcon />
              </IconButton>
            </Box>

            {/* Team Members Section */}
            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="subtitle1" fontWeight={600}>
                  Members ({currentTeam.members?.length || 0})
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<PersonAddIcon />}
                  onClick={handleOpenAddMember}
                >
                  Add Member
                </Button>
              </Box>

              <Stack spacing={1}>
                {currentTeam.members && currentTeam.members.length > 0 ? (
                  currentTeam.members.map((member) => (
                    <Box
                      key={member.id}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        p: 1.5,
                        border: '1px solid #e0e0e0',
                        borderRadius: 1,
                        '&:hover': {
                          bgcolor: '#f5f5f5'
                        }
                      }}
                    >
                      <Box>
                        <Typography variant="body1" fontWeight={500}>
                          {member.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {member.role}
                        </Typography>
                      </Box>
                      <IconButton
                        color="error"
                        size="small"
                        onClick={() => handleRemoveMember(member.id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))
                ) : (
                  <Typography variant="body2" color="text.secondary" textAlign="center" py={2}>
                    No members yet
                  </Typography>
                )}
              </Stack>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Edit Team Name Dialog */}
      <Dialog open={editNameDialogOpen} onClose={() => setEditNameDialogOpen(false)}>
        <DialogTitle>Edit Team Name</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Team Name"
            type="text"
            fullWidth
            variant="outlined"
            value={teamName}
            onChange={(e) => setTeamName(e.target.value)}
            sx={{ mt: 2, minWidth: 300 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditNameDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveTeamName} variant="contained">
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add Member Dialog */}
      <Dialog open={addMemberDialogOpen} onClose={() => setAddMemberDialogOpen(false)}>
        <DialogTitle>Add Member to {currentTeam.name}</DialogTitle>
        <DialogContent>
          <Autocomplete
            options={getAvailableUsers()}
            getOptionLabel={(option) => `${option.first_name} ${option.last_name}` || option.email}
            value={selectedUser}
            onChange={(event, newValue) => setSelectedUser(newValue)}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Select User"
                variant="outlined"
                margin="dense"
                sx={{ mt: 2, minWidth: 300 }}
              />
            )}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAddMemberDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleAddMember}
            variant="contained"
            disabled={!selectedUser}
          >
            Add Member
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default EditTeam;