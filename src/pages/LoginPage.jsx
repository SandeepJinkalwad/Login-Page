import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Paper,
  InputAdornment,
  IconButton,
  Divider,
  Link,
  Checkbox,
  FormControlLabel,
  Avatar
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Google,
  GitHub,
  Apple
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import Slide from "@mui/material/Slide";
import Snackbar from "@mui/material/Snackbar";
import SnackbarContent from "@mui/material/SnackbarContent";
const LoginPage = () => {
  const [open,setOpen] = useState(false);
  const [msg,setMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
  //   const matchedUser = storedUsers.find(
  //     (user) =>
  //       user.email === formData.email &&
  //       user.password === formData.password
  //   );

  //   if (matchedUser) {
  //     console.log('Login successful:', matchedUser);
  //     navigate('/home');
  //     if (formData.rememberMe) {
  //       localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));
  //     }
  //   } else {
  //     console.log('Invalid email or password');
  //   }
  // };
  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    const matchedUser = users.find(
      (u) => u.email === formData.email && u.password === formData.password
    );

    if (!matchedUser) {
      setMsg("Invalid email or password");
      setOpen(true);
      // alert("Invalid email or password");
      // show("Invalid email or password");
      return;
    }

    // store current logged-in user
    localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));

    navigate("/home");
  };


  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rememberMe' ? checked : value
    }));
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #2a1a3a 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: '"Outfit", "Segoe UI", sans-serif',
        '&::before': {
          content: '""',
          position: 'absolute',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
          top: '-10%',
          right: '-10%',
          borderRadius: '50%',
          animation: 'float 20s ease-in-out infinite',
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)',
          bottom: '-15%',
          left: '-10%',
          borderRadius: '50%',
          animation: 'float 15s ease-in-out infinite reverse',
        },
        '@keyframes float': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(30px, -30px) scale(1.1)' },
        },
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper
          elevation={24}
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: '24px',
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            transition: 'all 0.3s ease',
            '&:hover': {
              boxShadow: '0 16px 48px rgba(99, 102, 241, 0.2)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
            },
          }}
        >
          {/* Logo/Brand */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '64px',
                height: '64px',
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                mb: 2,
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)',
                animation: 'pulse 2s ease-in-out infinite',
                '@keyframes pulse': {
                  '0%, 100%': { transform: 'scale(1)' },
                  '50%': { transform: 'scale(1.05)' },
                },
              }}
            >
              <Lock sx={{ fontSize: 32, color: 'white' }} />
            </Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #ffffff 0%, #a5b4fc 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
                letterSpacing: '-0.5px',
              }}
            >
              Welcome Back
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.95rem' }}
            >
              Sign in to continue to your account
            </Typography>
          </Box>

          {/* Social Login Buttons */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              {[
                { icon: Google, label: 'Google', color: '#DB4437' },
                { icon: GitHub, label: 'GitHub', color: '#333' },
                { icon: Apple, label: 'Apple', color: '#000' }
              ].map(({ icon: Icon, label, color }) => (
                <Button
                  key={label}
                  fullWidth
                  variant="outlined"
                  startIcon={<Icon />}
                  sx={{
                    py: 1.5,
                    borderColor: 'rgba(255, 255, 255, 0.15)',
                    color: 'rgba(255, 255, 255, 0.9)',
                    borderRadius: '12px',
                    textTransform: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 500,
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      background: 'rgba(255, 255, 255, 0.05)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {label}
                </Button>
              ))}
            </Box>

            <Divider sx={{ my: 3 }}>
              <Typography
                variant="body2"
                sx={{
                  color: 'rgba(255, 255, 255, 0.5)',
                  px: 2,
                  fontSize: '0.85rem',
                  fontWeight: 500,
                }}
              >
                OR CONTINUE WITH EMAIL
              </Typography>
            </Divider>
          </Box>

          {/* Login Form */}
          <form onSubmit={handleSubmit}>
            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(6px)',
                    transition: 'all 0.25s ease',

                    '& fieldset': {
                      borderColor: 'rgba(255,255,255,0.12)',
                    },

                    '&:hover fieldset': {
                      borderColor: 'rgba(255,255,255,0.25)',
                    },

                    '&.Mui-focused fieldset': {
                      borderColor: '#7c82ff',
                      borderWidth: '1.5px',
                    },

                    '&.Mui-focused': {
                      background: 'rgba(255,255,255,0.06)',
                      boxShadow: '0 0 0 3px rgba(124,130,255,0.15)',
                    },
                  },

                  '& .MuiOutlinedInput-input': {
                    py: 1.6,
                    fontSize: '0.95rem',

                    '&::placeholder': {
                      color: 'rgba(255,255,255,0.45)',
                      opacity: 1,
                    },
                  },
                }}
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: 'rgba(255, 255, 255, 0.5)' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        sx={{ color: 'rgba(255, 255, 255, 0.5)' }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: 'white',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.04)',
                    backdropFilter: 'blur(6px)',
                    transition: 'all 0.25s ease',

                    '& fieldset': {
                      borderColor: 'rgba(255,255,255,0.12)',
                    },

                    '&:hover fieldset': {
                      borderColor: 'rgba(255,255,255,0.25)',
                    },

                    '&.Mui-focused fieldset': {
                      borderColor: '#7c82ff',
                      borderWidth: '1.5px',
                    },

                    '&.Mui-focused': {
                      background: 'rgba(255,255,255,0.06)',
                      boxShadow: '0 0 0 3px rgba(124,130,255,0.15)',
                    },
                  },

                  '& .MuiOutlinedInput-input': {
                    py: 1.6,
                    fontSize: '0.95rem',

                    '&::placeholder': {
                      color: 'rgba(255,255,255,0.45)',
                      opacity: 1,
                    },
                  },
                }}
              />
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    sx={{
                      color: 'rgba(255, 255, 255, 0.5)',
                      '&.Mui-checked': {
                        color: '#6366f1',
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem' }}>
                    Remember me
                  </Typography>
                }
              />
              <Link
                href="#"
                sx={{
                  color: '#6366f1',
                  textDecoration: 'none',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    color: '#818cf8',
                    textDecoration: 'underline',
                  },
                }}
              >
                Forgot password?
              </Link>
            </Box>

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              sx={{
                py: 1.75,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'none',
                boxShadow: '0 4px 16px rgba(99, 102, 241, 0.4)',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 8px 24px rgba(99, 102, 241, 0.6)',
                  transform: 'translateY(-2px)',
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: '-100%',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                  transition: 'left 0.5s ease',
                },
                '&:hover::before': {
                  left: '100%',
                },
              }}
            >
              Sign In
            </Button>
          </form>

          {/* Sign Up Link */}
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
              Don't have an account?{' '}
              <Link
                href="/register"
                sx={{
                  color: '#6366f1',
                  textDecoration: 'none',
                  fontWeight: 600,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    color: '#818cf8',
                    textDecoration: 'underline',
                  },
                }}
              >
                Sign up for free
              </Link>
            </Typography>
          </Box>
        </Paper>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 4 }}>
          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.4)' }}>
            © 2024 Your Company. All rights reserved.
          </Typography>
        </Box>
      </Container>
      <Snackbar
      anchorOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={open}
      autoHideDuration={3000}
      onClose={()=>setOpen(false)}
      TransitionComponent={Slide}
      transitionDuration={600}
    >
      <SnackbarContent
        message={msg}
        style={{ backgroundColor: 'red' }}
      />
    </Snackbar>
    </Box>
  );
};

export default LoginPage;