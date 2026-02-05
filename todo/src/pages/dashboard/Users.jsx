import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';
import { useState, useEffect } from 'react';
import { useGetUsersQuery } from "../../features/api/user/userApi";


const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    fontSize: 17,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 15,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

export default function CustomizedTables() {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const open = Boolean(anchorEl);

  const {
    data,
    isLoading,
    isError,
    error,
  } = useGetUsersQuery();

  const rows = data?.data || data || []; 

  const handleClick = (event, row) => {
    setAnchorEl(event.currentTarget);
    setSelectedRow(row);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setSelectedRow(null);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString();
  };

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", minHeight: 400 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box sx={{ p: 3, color: "error.main" }}>
        Error: {error?.data?.message || "Failed to load users"}
      </Box>
    );
  }

  return (
    <>
      <TableContainer component={Paper}>
  <Table sx={{ minWidth: 1400 }}>
    <TableHead sx={{ bgcolor: "#dadada" }}>
      <TableRow>
        <StyledTableCell>ID</StyledTableCell>
        <StyledTableCell>First Name</StyledTableCell>
        <StyledTableCell>Middle Name</StyledTableCell>
        <StyledTableCell>Last Name</StyledTableCell>
        <StyledTableCell>Suffix</StyledTableCell>
        <StyledTableCell>Username</StyledTableCell>
        <StyledTableCell>Role</StyledTableCell>
        <StyledTableCell>Charging</StyledTableCell>
        <StyledTableCell>Team</StyledTableCell>
        <StyledTableCell>Deleted at</StyledTableCell>
        <StyledTableCell>Created at</StyledTableCell>
        <StyledTableCell>Updated at</StyledTableCell>
        <StyledTableCell align="center">Actions</StyledTableCell>
      </TableRow>
    </TableHead>

    <TableBody>
      {rows.map((row) => (
        <StyledTableRow key={row.id}>
          <StyledTableCell>{row.id}</StyledTableCell>
          <StyledTableCell>{row.first_name || '-'}</StyledTableCell>
          <StyledTableCell>{row.middle_name || '-'}</StyledTableCell>
          <StyledTableCell>{row.last_name || '-'}</StyledTableCell>
          <StyledTableCell>{row.suffix || '-'}</StyledTableCell>
          <StyledTableCell>{row.username || '-'}</StyledTableCell>
          <StyledTableCell>{row.role?.name || '-'}</StyledTableCell>
          <StyledTableCell>{row.charging?.name || '-'}</StyledTableCell>
          <StyledTableCell>{row.team?.name || row.team || '-'}</StyledTableCell>
          <StyledTableCell>{formatDate(row.deleted_at)}</StyledTableCell>
          <StyledTableCell>{formatDate(row.created_at)}</StyledTableCell>
          <StyledTableCell>{formatDate(row.updated_at)}</StyledTableCell>

          <StyledTableCell align="center">
            <IconButton onClick={(e) => handleClick(e, row)}>
              <MoreVertIcon />
            </IconButton>
          </StyledTableCell>
        </StyledTableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>

      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        <MenuItem>Edit</MenuItem>
        <MenuItem>Archive</MenuItem>
      </Menu>
    </>
  );
}