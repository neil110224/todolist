import * as React from 'react';
import Button from '@mui/material/Button';
import MuiSnackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import Slide from '@mui/material/Slide';

function SlideTransition(props) {
  return <Slide {...props} direction="left" />;
}

export default function Snackbar() {
  const [state, setState] = React.useState({
    open: false,
    message: '',
    severity: 'success', // 'success' | 'error'
  });

  const showSuccess = () => {
    setState({
      open: true,
      message: 'Command executed successfully!',
      severity: 'success',
    });
  };

  const showError = () => {
    setState({
      open: true,
      message: 'Something went wrong!',
      severity: 'error',
    });
  };

  const handleClose = (_, reason) => {
    if (reason === 'clickaway') return;
    setState((prev) => ({ ...prev, open: false }));
  };

  return (
    <div>
      {/* Demo buttons */}
      <Button onClick={showSuccess}>Success</Button>
      <Button color="error" onClick={showError}>
        Error
      </Button>

      <MuiSnackbar
        open={state.open}
        onClose={handleClose}
        autoHideDuration={1200}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        TransitionComponent={SlideTransition}
      >
        <Alert
          onClose={handleClose}
          severity={state.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {state.message}
        </Alert>
      </MuiSnackbar>
    </div>
  );
}
