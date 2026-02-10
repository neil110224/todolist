import { Box, Button, IconButton, Typography, Dialog, DialogTitle, DialogContent } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import ArchiveIcon from '@mui/icons-material/Archive';
import CloseIcon from '@mui/icons-material/Close';
import React, { useState } from "react";
import UserArchive from "../pages/dialog/archivedialog/UserArchive";
import RoleArchive from "../pages/dialog/archivedialog/RoleArchive";
import TeamArchive from "../pages/dialog/archivedialog/TeamArchive";
import ChargingArchive from "../pages/dialog/archivedialog/ChargingArchive";
import ProjectArchive from "../pages/dialog/archivedialog/ProjectArchive";


const pageConfig = {
  HOME: {
    title: "Home",
    buttonLabel: "Add new project",
    hasArchive: true,
    archiveTitle: "Archived Projects",
    archiveComponent: ProjectArchive,
  },
  USERS: {
    title: "Users",
    buttonLabel: "Add User",
    hasArchive: true,
    archiveTitle: "Archived Users",
    archiveComponent: UserArchive,
  },
  ROLE: {
    title: "Roles",
    buttonLabel: "Add Role",
    hasArchive: true,
    archiveTitle: "Archived Roles",
    archiveComponent: RoleArchive,
  },
  TEAM: {
    title: "Team",
    buttonLabel: "Add Team",
    hasArchive: true,
    archiveTitle: "Archived Teams",
    archiveComponent: TeamArchive,
  },
  SDLC: {
    title: "SDLC",
    buttonLabel: "Add Process",
    hasArchive: true,
    
  },
  CHARGING: {
    title: "Charging",
    buttonLabel: "Add Charge",
    hasArchive: true,
    archiveTitle: "Archived CHARGING",
    archiveComponent: ChargingArchive,
  },
};


const TopNavContent = ({ activePage, onAddClick }) => {
  const [openArchiveDialog, setOpenArchiveDialog] = useState(false);
  
  const config = pageConfig[activePage] || {
    title: activePage,
    buttonLabel: "Add",
    hasArchive: false,
  };

  const handleOpenArchive = () => {
    setOpenArchiveDialog(true);
  };

  const handleCloseArchive = () => {
    setOpenArchiveDialog(false);
  };

  const ArchiveComponent = config.archiveComponent;

  return (
    <>
      <Box
        sx={{
          bgcolor: "#ffffff",
          display: "flex",
          height: "80px",
          minHeight: "80px",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 2rem",
          borderRadius: "10px 10px 0 0",
          borderBottom: "1px solid #9e9d9d",
          flexShrink: 0,
        }}
      >
        {/* LEFT: Page title */}
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", color: "#333" }}
        >
          {config.title}
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          {/* RIGHT: Fixed-width Add button */}
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            sx={{
              textTransform: "none",
              width: 200,
              justifyContent: "center",
            }}
            onClick={onAddClick}
          >
            {config.buttonLabel}
          </Button>

          {config.hasArchive && (
  <IconButton onClick={handleOpenArchive}>
    <ArchiveIcon sx={{ fontSize: 30 }} />
  </IconButton>
)}

        </Box>
      </Box>

      {/* Archive Dialog */}
      <Dialog
  open={openArchiveDialog}
  onClose={handleCloseArchive}
  maxWidth="xl"
  fullWidth
>
  <DialogTitle
    sx={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid #e0e0e0",
      fontWeight: "bold",
    }}
  >
    {config.archiveTitle}
    <IconButton onClick={handleCloseArchive}>
      <CloseIcon />
    </IconButton>
  </DialogTitle>

  <DialogContent sx={{ mt: 2 }}>
    {ArchiveComponent && <ArchiveComponent />}
  </DialogContent>
</Dialog>

    </>
  );
};

export default TopNavContent;