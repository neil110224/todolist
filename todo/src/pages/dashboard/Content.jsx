import * as React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Checkbox,
  IconButton,
  Tabs,
  Tab,
  Stack,
} from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

function TodoCard({ title, description, time, checked }) {
  return (
    <Card sx={{ mb: 2, boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      <CardContent>
        <Stack direction="row" alignItems="flex-start" spacing={1}>
          <Checkbox checked={checked} />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              {title}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {description}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {time}
            </Typography>
          </Box>
          <IconButton size="small">
            <MoreHorizIcon />
          </IconButton>
        </Stack>
      </CardContent>
    </Card>
  );
}

function TodoListBox() {
  const [activeTab, setActiveTab] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const tasks = [
    {
      title: 'Create Treatment Plan',
      description: 'Lorem ipsum dolor sit amet, consectetur elit iday norem idstib',
      time: '10:30 AM - 12:00 PM',
      checked: true,
    },
    {
      title: 'Create Treatment Plan',
      description: 'Lorem ipsum dolor sit amet, consectetur elit iday norem idstib',
      time: '10:30 AM - 12:00 PM',
      checked: true,
    },
  ];

  return (
    <Box sx={{ width: '100%', maxWidth: 800, mx: 'auto', p: 3 }}>
      <Tabs 
        value={activeTab} 
        onChange={handleTabChange}
        sx={{ mb: 3, borderBottom: 1, borderColor: 'divider' }}
      >
        <Tab label="Active Task" />
        <Tab label="Completed" />
      </Tabs>

      <Box>
        {tasks.map((task, index) => (
          <TodoCard
            key={index}
            title={task.title}
            description={task.description}
            time={task.time}
            checked={task.checked}
          />
        ))}
      </Box>
    </Box>
  );
}

export default TodoListBox;