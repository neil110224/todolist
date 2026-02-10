import React, { useState } from 'react';
import { styled } from '@mui/material/styles';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import Box from '@mui/material/Box';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Slide from '@mui/material/Slide';

import {
  useGetUsersQuery,
  useUpdateUserMutation,
} from "../../../features/api/user/userApi";

import DataTable from '../../../component/reuseable/DataTable';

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

const UserArchive = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  const open = Boolean(anchorEl);

  /* ================= API ================= */

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetUsersQuery({ status: 'inactive' });

  const [updateUser] = useUpdateUserMutation();

  const archivedRows = Array.isArray(data?.data || data)
    ? (data?.data || data)
    : [];

  /* ================= Handlers ================= */

  const handleClick = (event, row) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const handleRestore = async () => {
    if (!selectedRow) return;

    try {
      await updateUser({
        id: selectedRow.id,
        data: { deleted_at: null },
      }).unwrap();

      setSnackbar({
        open: true,
        message: 'User restored successfully!',
        severity: 'success',
      });

      handleCloseMenu();
      refetch();

    } catch (err) {
      console.error('Failed to restore user:', err);
      console.error('Error details:', err.data);
      console.error('Status:', err.status);

      setSnackbar({
        open: true,
        message: err.data?.message || 'Failed to restore user',
        severity: 'error',
      });
    }
  };

  // this is the variable that closes the snackbar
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
    { id: 'deleted_at', label: 'Archived at', render: row => formatDate(row.deleted_at) },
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
    <Box>
      <DataTable
        columns={columns}
        rows={archivedRows}
        totalCount={archivedRows.length}
        isLoading={isLoading}
        isError={isError}
        error={error}
        tableSx={{ minWidth: 1400 }}
        headSx={{ bgcolor: "#dadada" }}
      />

      <Menu anchorEl={anchorEl} open={open} onClose={handleCloseMenu}>
        <MenuItem onClick={handleRestore}>Restore</MenuItem>
      </Menu>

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
    </Box>
  );
};

export default UserArchive;