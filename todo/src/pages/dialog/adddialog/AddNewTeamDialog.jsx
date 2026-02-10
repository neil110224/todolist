import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  CircularProgress,
  Snackbar,
  Slide,
} from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Slide transition from right (matching AddNewUserDialog)
function SlideTransition(props) {
  return <Slide {...props} direction="left" />;
}

const AddNewTeamDialog = ({ open, onClose, onSave, isLoading }) => {
  const [formData, setFormData] = useState({
    name: "",          // Team name field
    description: "",   // Team description field
    // Add more fields here if your API requires them (e.g., code: "")
  });

  // Snackbar state for success message
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSnackbarClose = () => setSnackbarOpen(false);

  const handleSubmit = () => {
    // Basic validation (optional: ensure name is not empty)
    if (!formData.name.trim()) {
      alert("Team name is required!");
      return;
    }

    const payload = {
      ...formData,
      // Add any transformations if needed (e.g., no ID parsing like in user dialog)
    };

    console.log("CREATE TEAM PAYLOAD:", payload);
    onSave(payload);  // Calls the parent handler (e.g., handleCreateTeam in Navbar)

    // Show success Snackbar
    setSnackbarOpen(true);

    onClose();  // Close the dialog
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Team</DialogTitle>

        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField
              label="Team Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              fullWidth
              required  // Marks as required
            />

            <TextField
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
            />
            {/* Add more TextField or Select components here if needed */}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={isLoading}
            startIcon={isLoading && <CircularProgress size={20} />}
          >
            {isLoading ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Success Snackbar */}
      <Snackbar
        open={snackbarOpen}
        onClose={handleSnackbarClose}
        autoHideDuration={2000}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        TransitionComponent={SlideTransition}
        sx={{
          '& .MuiSnackbarContent-root': {
            bgcolor: 'green',
            display: 'flex',
            alignItems: 'center',
            gap: 1,
          },
        }}
        message={
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CheckCircleIcon /> Team added successfully!
          </span>
        }
      />
    </>
  );
};

export default AddNewTeamDialog;