// CustomizedTables.jsx
import { styled } from '@mui/material/styles';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Slide from '@mui/material/Slide';
import { useState } from 'react';


// These are the import from the userApi.jsx
import {
  useGetUsersQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
} from "../../features/api/user/userApi";

// these are the some of reuseable components
import EditUserDialog from '../dialog/UserDialog';
import DataTable from '../../component/reuseable/DataTable';
import Confirmation from '../../component/reuseable/Confirmation';

/* ================= Slide from Right ================= */

function SlideFromRight(props) {
  return <Slide {...props} direction="left" />;
}

/* ================= Styled Cells ================= */

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    fontSize: 18,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 15,
  },
}));

const StyledTableRow = styled(TableCell)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

/* ================= Component ================= */

export default function CustomizedTables() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [archiveDialogOpen, setArchiveDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const open = Boolean(anchorEl);

  const { data, isLoading, isError, error, refetch } = useGetUsersQuery();
  const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();
  const [deleteUser] = useDeleteUserMutation();

  const allRows = data?.data || data || [];
  const rows = Array.isArray(allRows)
    ? allRows.filter(row => !row.deleted_at)
    : [];

  /* ================= Menu Handlers ================= */

  const handleClick = (event, row) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    setEditDialogOpen(true);
    handleClose();
  };

  const handleArchiveClick = () => {
    setArchiveDialogOpen(true);
    handleClose();
  };

  /* ================= Dialog Handlers ================= */

  const handleEditDialogClose = () => {
    setEditDialogOpen(false);
    setSelectedRow(null);
  };

  const handleArchiveDialogClose = () => {
    setArchiveDialogOpen(false);
    setSelectedRow(null);
  };

  /* ================= Archive ================= */

  const handleArchiveConfirm = async () => {
    if (!selectedRow) return;

    try {
      await deleteUser(selectedRow.id).unwrap();

      setSnackbar({
        open: true,
        message: 'User archived successfully!',
        severity: 'success',
      });

      handleArchiveDialogClose();
      setTimeout(() => refetch(), 500);

    } catch (err) {
      console.error('Failed to archive user:', err);

      setSnackbar({
        open: true,
        message: 'Failed to archive user',
        severity: 'error',
      });
    }
  };

  /* ================= Update ================= */

  const handleSaveUser = async (updatedData) => {
    try {
      await updateUser({
        id: selectedRow.id,
        data: updatedData,
      }).unwrap();

      setSnackbar({
        open: true,
        message: 'User updated successfully!',
        severity: 'success',
      });

      handleEditDialogClose();

    } catch (err) {
      console.error('Failed to update user:', err);

      setSnackbar({
        open: true,
        message: 'Failed to update user',
        severity: 'error',
      });
    }
  };

  const handleCloseSnackbar = (_, reason) => {
    if (reason === 'clickaway') return;
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  /* ================= Columns ================= */

  const formatDate = (dateString) =>
    dateString ? new Date(dateString).toLocaleString() : '-';

  const columns = [
    { id: 'id', label: 'ID' },
    { id: 'first_name', label: 'First Name', render: row => row.first_name || '-' },
    { id: 'middle_name', label: 'Middle Name', render: row => row.middle_name || '-' },
    { id: 'last_name', label: 'Last Name', render: row => row.last_name || '-' },
    { id: 'suffix', label: 'Suffix', render: row => row.suffix || '-' },
    { id: 'username', label: 'Username', render: row => row.username || '-' },
    { id: 'role', label: 'Role', render: row => row.role?.name || '-' },
    { id: 'charging', label: 'Charging', render: row => row.charging?.name || '-' },
    { id: 'team', label: 'Team', render: row => row.team?.name || row.team || '-' },
    { id: 'created_at', label: 'Created at', render: row => formatDate(row.created_at) },
    { id: 'updated_at', label: 'Updated at', render: row => formatDate(row.updated_at) },
    {
      id: 'actions',
      label: 'Actions',
      align: 'center',
      render: row => (
        <IconButton onClick={(e) => handleClick(e, row)}>
          <MoreVertIcon />
        </IconButton>
      ),
    },
  ];

  /* ================= Render ================= */

  return (
    <>
      <DataTable
        columns={columns}
        rows={rows}
        totalCount={rows.length}
        isLoading={isLoading}
        isError={isError}
        error={error}
        tableSx={{ minWidth: 1400 }}
        headSx={{ bgcolor: "#dadada" }}
      />

      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem onClick={handleEdit}>Edit</MenuItem>
        <MenuItem onClick={handleArchiveClick}>Archive</MenuItem>
      </Menu>

      <Confirmation
        open={archiveDialogOpen}
        onClose={handleArchiveDialogClose}
        onConfirm={handleArchiveConfirm}
        title="Confirm Archive"
        message={`Are you sure you want to archive ${selectedRow?.first_name} ${selectedRow?.last_name}?`}
      />

      <EditUserDialog
        open={editDialogOpen}
        onClose={handleEditDialogClose}
        user={selectedRow}
        onSave={handleSaveUser}
        isLoading={isUpdating}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        TransitionComponent={SlideFromRight}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={handleCloseSnackbar}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}
