import React, { useEffect, useState } from "react";
import {
  Avatar,
  AvatarGroup,
  Box,
  Card,
  CardContent,
  Typography,
  CircularProgress,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useGetUsersQuery } from "../../features/api/user/userApi";
import EditTeam from "../dialog/editdialog/EditTeam";

const Team = () => {
  const [teams, setTeams] = useState([]);

  // Menu state
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  
  // Dialog state
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [teamToEdit, setTeamToEdit] = useState(null); // ← New separate state for dialog

  const { data, isLoading, isError, error } = useGetUsersQuery();
 
  useEffect(() => {
    if (!data) return;

    const users = Array.isArray(data?.data)
      ? data.data
      : Array.isArray(data)
      ? data
      : [];

    const teamGroups = {
      Omega: [],
      Alpha: [],
      Beta: [],
      Delta: [],
    };

    users.forEach((user) => {
      const teamName = user.team?.name || user.team;

      if (teamGroups[teamName]) {
        teamGroups[teamName].push({
          id: user.id,
          name: `${user.first_name} ${user.last_name}`,
          avatar: user.avatar || user.profile_picture,
          role: user.role?.name || "Member",
        });
      }
    });

    setTeams(
      Object.keys(teamGroups).map((teamName) => ({
        id: teamName.toLowerCase(), // ← Unique ID based on team name
        name: teamName,
        members: teamGroups[teamName],
      }))
    );
  }, [data]);

  /* =======================
     Menu handlers
     ======================= */
  const handleMenuOpen = (event, team) => {
    setAnchorEl(event.currentTarget);
    setSelectedTeam(team);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    // Don't reset selectedTeam here - keep it for the dialog
  };

  const handleEdit = () => {
    console.log("EDIT TEAM:", selectedTeam);
    setTeamToEdit(selectedTeam);  // ← Set the team to edit
    setEditDialogOpen(true);      // ← Open dialog
    handleMenuClose();            // ← Close menu
  };

  const handleEditDialogClose = () => {
    setEditDialogOpen(false);
    setTeamToEdit(null);          // ← Clear after dialog closes
    setSelectedTeam(null);        // ← Clear selected team
  };

  const handleArchive = () => {
    console.log("ARCHIVE TEAM:", selectedTeam);
    handleMenuClose();
    setSelectedTeam(null);
  };

  /* =======================
     Loading & Error
     ======================= */
  if (isLoading) {
    return (
      <Box sx={{ minHeight: "60vh", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color="error" fontWeight={600}>
          Failed to load teams
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {error?.data?.message || "Something went wrong"}
        </Typography>
      </Box>
    );
  }

  /* =======================
     Main UI
     ======================= */
  return (
    <Box sx={{ p: 2, bgcolor: "#fafafa" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 2,
        }}
      >
        {teams.map((team) => (
          <Card
            key={team.id}
            sx={{
              borderRadius: 2,
              border: "1px solid #e0e0e0",
              boxShadow: "none",
            }}
          >
            <CardContent>
              {/* Header */}
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>
                    {team.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {team.members.length} members
                  </Typography>
                </Box>

                {/* More menu */}
                <IconButton onClick={(e) => handleMenuOpen(e, team)}>
                  <MoreVertIcon />
                </IconButton>
              </Box>

              {/* Avatars */}
              {team.members.length > 0 && (
                <AvatarGroup max={5} sx={{ mb: 2 }}>
                  {team.members.map((member) => (
                    <Avatar key={member.id} src={member.avatar}>
                      {!member.avatar && member.name.charAt(0)}
                    </Avatar>
                  ))}
                </AvatarGroup>
              )}

              {/* Members */}
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
                {team.members.map((member) => (
                  <Box key={member.id} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Avatar sx={{ width: 36, height: 36 }} src={member.avatar}>
                      {!member.avatar && member.name.charAt(0)}
                    </Avatar>

                    <Box>
                      <Typography variant="body2" fontWeight={500}>
                        {member.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {member.role}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Edit Team Dialog */}
      <EditTeam
        open={editDialogOpen}
        onClose={handleEditDialogClose}
        team={teamToEdit}
      />

      {/* Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem onClick={handleEdit}>Edit</MenuItem>
        <MenuItem onClick={handleArchive}>Archive</MenuItem>
      </Menu>
    </Box>
  );
};

export default Team;