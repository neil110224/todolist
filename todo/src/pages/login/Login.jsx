import { Box, TextField, Button } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import reindeer from "../../assets/reindeer.jpg";
import mis from "../../assets/mis.png";
import { schema } from '../schema/LoginSchema';
import { useUserLoginMutation } from '../../features/api/login/loginApi';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../../features/api/slice/authSlice';


const Login = () => {
const navigate = useNavigate()
const dispatch = useDispatch();
const [userLogin] = useUserLoginMutation()

  // 1. Initialize React Hook Form with Yup validation schema
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      username: '',
      password: ''
    }
  });

  // 2. Form submission handler
  const onSubmit = async(data) => {
    console.log('Login data:', data);
    // Add your login API call here
    try {
      const response = await userLogin(data).unwrap()

      // Backend returns response.data.user and response.data.access_token
    const user = response.data.user;
    const token = response.data.access_token;

    // Save to Redux
    dispatch(setCredentials({ user, token }));

    // Save to localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

      navigate("/content")
    } catch (error) {
      console.log(error)
    }
    // Example: await loginAPI(data.username, data.password);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {/* CARD */}
      <Box
        sx={{
          width: '100%',
          maxWidth: { xs: '100%', md: 900 },
          height: { xs: 'auto', md: 520 },
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          bgcolor: '#fff',
          borderRadius: 2,
          boxShadow: '0 10px 30px rgba(51, 47, 47, 0.15)',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* LEFT PANEL - 3. Wrapped in form element */}
        <Box
          component="form"
          onSubmit={handleSubmit(onSubmit)}
          sx={{
            mt: { xs: 'auto', md: 'auto' },
            mb: { xs: 4, md: 8 },
            flex: { xs: 1, md: 1 },
            p: { xs: 3, md: 10 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <Box sx={{ mb: 3 }}>
            <Box
              component="h2"
              sx={{
                m: 4,
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                letterSpacing: 1,
                textAlign: 'center',
                fontSize: { xs: 24, md: 28 }
              }}
            >
              SIGN <Box component="span" sx={{ color: '#2bb0e6' }}>IN</Box>
            </Box>
          </Box>

          {/* 4. Username field with validation */}
          <TextField
            {...register('username')}
            placeholder="Username"
            fullWidth
            error={!!errors.username}
            helperText={errors.username?.message}
            sx={{
              mb: 2.5,
              '& .MuiInputBase-input': {
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: { xs: 12, md: 14 },
              }
            }}  
          />

          {/* 5. Password field with validation */}
          <TextField
            {...register('password')}
            placeholder="Password"
            type="password"
            fullWidth
            error={!!errors.password}
            helperText={errors.password?.message}
            sx={{
              mb: 1.5,
              '& .MuiInputBase-input': {
                fontFamily: 'Montserrat, sans-serif',
                fontWeight: 700,
                fontSize: { xs: 12, md: 14 },
              }
            }}
          />

          {/* 6. Submit button */}
          <Button
            type="submit"
            fullWidth
            sx={{
              py: { xs: 1, md: 1.3 },
              bgcolor: '#2bb0e6',
              color: '#fff',
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 700,
              fontSize: { xs: 12, md: 14 },
              mb: 3,
              '&:hover': { bgcolor: '#1a97c9' },
              boxShadow: '0px 5px 5px rgba(0,0,0,0.5)',
            }}
          >
            SIGN IN
          </Button>
        </Box>

        {/* RIGHT PANEL */}
        <Box
          sx={{
            flex: 1,
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          <img
            src={reindeer}
            alt="Work Illustration"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
            }}
          />

          {/* MIS Logo and Copyrights on top */}
          <Box
            sx={{
              position: 'absolute',
              top: 16,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 1,
              textAlign: 'center',
              color: '#fff',
              textShadow: '0 0 5px rgba(0,0,0,0.5)',
            }}
          >
            <img
              src={mis}
              alt="MIS Logo"
              style={{
                width: 50,
                height: 'auto',
                objectFit: 'contain',
              }}
            />
            <div sx={{
              fontFamily: 'Montserrat, sans-serif',
              fontWeight: 600,
              fontSize: 12,
              color: '#fff',
              textShadow: '0 0 5px rgba(0,0,0,0.5)',
              textAlign: 'center'
            }}>
              Powered By <strong>MIS</strong>
            </div>
            <div sx={{
              fontFamily: 'Montserrat, sans-serif',
              textShadow: '0 0 5px rgba(0,0,0,0.5)',
              textAlign: 'center'
            }}>
              All rights reserved © 2021
            </div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Login;