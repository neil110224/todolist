import {
  Avatar,
  Box,
  Typography,
  Menu,
  MenuItem,
} from "@mui/material";

import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import PersonIcon from "@mui/icons-material/Person";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { selectCurrentUser } from "../features/api/slice/authSlice";
import NestedList from "./sidebar";

import ChangeProfileDialog from "../pages/dialog/ChangeProfileDialog";  
import MainContent from "./MainContent";

import { useCreateUserMutation } from "../features/api/user/userApi"; // ✅ ADD THIS IMPORT
import TopNavContent from "./TopNavContent";
import AddNewUserDialog from "../pages/dialog/adddialog/AddNewUserDialog";
import AddNewTeamDialog from "../pages/dialog/adddialog/AddNewTeamDialog";
import { useCreateTeamMutation } from "../features/api/team/teamApi";

const Navbar = () => {
  const user = useSelector(selectCurrentUser);
  const firstName = user?.first_name;
  const [addUserOpen, setAddUserOpen] = useState(false);
  const [addTeamOpen, setAddTeamOpen] = useState(false); // ✅ NEW STATE FOR TEAM DIALOG
  const [activePage, setActivePage] = useState("HOME");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [profileDialogOpen, setProfileDialogOpen] = useState(false);

  // ✅ ADD THIS - Create user mutation
  const [createUser, { isLoading: isCreatingUser }] = useCreateUserMutation();
  // ✅ NEW - Create team mutation (similar to create user)
  const [createTeam, { isLoading: isCreatingTeam }] = useCreateTeamMutation();

  const open = Boolean(anchorEl);

  const handleAvatarClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const handleChangeProfile = () => {
    setProfileDialogOpen(true);
    handleClose();
  };

  const handleProfileDialogClose = () => {
    setProfileDialogOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.clear();
    window.location.replace("http://localhost:5173");
  };

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed((prev) => !prev);
  };

  const handleAddClick = () => {
    if (activePage === "USERS") {
      setAddUserOpen(true);
    }
   
     else if (activePage === "TEAM") setAddTeamOpen(true);
  };

  

  // ✅ ADD THIS - Handle create user
  const handleCreateUser = async (userData) => {
    try {
      await createUser(userData).unwrap();
      setAddUserOpen(false);
      
    } catch (error) {
      console.error('Failed to create user:', error);
      // Optional: Show error message
      alert('Failed to create user: ' + (error?.data?.message || 'Unknown error'));
    }
  };

  // ✅ NEW - Handle create team (similar to create user)
  const handleCreateTeam = async (teamData) => {
    try {
      await createTeam(teamData).unwrap();
      setAddTeamOpen(false);  
    } catch (error) {
      console.error('Failed to create team:', error);
      alert('Failed to create team: ' + (error?.data?.message || 'Unknown error'));
    }
  };

  return (
    <Box sx={{ display: "flex", height: "100vh", overflow: "hidden" }}>
      {/* Sidebar */}
      <Box
        sx={{
          bgcolor: "#f4f4f4",
          width: isSidebarCollapsed ? "70px" : "250px",
          transition: "width 0.3s ease",
          flexShrink: 0,
        }}
      >
        <NestedList
          onToggleSidebar={handleToggleSidebar}
          isCollapsed={isSidebarCollapsed}
          onSelectPage={setActivePage}
        />
      </Box>

      {/* Right side */}
      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          bgcolor: "#eeeded",
          marginRight: 5,
          borderRadius: 2,
          overflow: "hidden",
        }}
      >
        {/* Top Bar */}
        <Box
          sx={{
            bgcolor: "#f4f4f4",
            height: 60,
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <Typography sx={{ mr: 2 }}>{firstName}</Typography>

          <Avatar
            src={user?.profile_picture || "/static/images/avatar/2.jpg"}
            sx={{ mr: 4, cursor: "pointer" }}
            onClick={handleAvatarClick}
          />

          <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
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

        <TopNavContent activePage={activePage} onAddClick={handleAddClick} />

        {/* ✅ UPDATED - Added onSave and isLoading props */}
        <AddNewUserDialog
          open={addUserOpen}
          onClose={() => setAddUserOpen(false)}
          onSave={handleCreateUser}
          isLoading={isCreatingUser}
        />

        
        <AddNewTeamDialog
          open={addTeamOpen}
          onClose={() => setAddTeamOpen(false)}
          onSave={handleCreateTeam}
          isLoading={isCreatingTeam}
        />

        {/* Page Content */}
        <MainContent activePage={activePage} />
      </Box>

      <ChangeProfileDialog
        open={profileDialogOpen}
        onClose={handleProfileDialogClose}
        user={user}
      />
    </Box>
  );
};

export default Navbar;