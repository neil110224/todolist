import { Box, Typography } from "@mui/material";
import { useGetUsersQuery } from "../../features/api/user/userApi";

const Team = () => {
  const { data, isLoading, error } = useGetUsersQuery();

  if (isLoading) return <Box>Loading...</Box>;
  if (error) return <Box>Error: {JSON.stringify(error)}</Box>;

  // Ensure users is always an array
  const users = Array.isArray(data) ? data : data?.data;

  return (
    <Box>
      {users?.map(user => (
        <Typography key={user.id}>{user.first_name}</Typography>
      ))}
    </Box>
  );
};

export default Team;
