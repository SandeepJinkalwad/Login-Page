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
  Person,
  Google,
  GitHub,
  Apple
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const RegistrationPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    agree: false
  });
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const existingUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = [...existingUsers, formData];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    console.log('Registration saved:', formData)
    navigate('/');
  };

  const handleChange = (e) => {
    const { name, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'agree' ? checked : value
    }));
  };

  const inputStyle = {
    '& .MuiOutlinedInput-root': {
      color: 'white',
      borderRadius: '14px',
      background: 'rgba(255,255,255,0.04)',
      backdropFilter: 'blur(6px)',
      transition: 'all 0.25s ease',

      '& fieldset': {
        borderColor: 'rgba(255,255,255,0.12)'
      },

      '&:hover fieldset': {
        borderColor: 'rgba(255,255,255,0.25)'
      },

      '&.Mui-focused fieldset': {
        borderColor: '#7c82ff',
        borderWidth: '1.5px'
      },

      '&.Mui-focused': {
        background: 'rgba(255,255,255,0.06)',
        boxShadow: '0 0 0 3px rgba(124,130,255,0.15)'
      }
    },

    '& .MuiOutlinedInput-input': {
      py: 1.6,
      fontSize: '0.95rem',

      '&::placeholder': {
        color: 'rgba(255,255,255,0.45)',
        opacity: 1
      }
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #2a1a3a 100%)',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: '"Outfit", "Segoe UI", sans-serif'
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
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
          }}
        >
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Avatar
              sx={{
                width: 64,
                height: 64,
                mx: 'auto',
                mb: 2,
                background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'
              }}
            >
              <Person />
            </Avatar>

            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #ffffff 0%, #a5b4fc 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            >
              Create Account
            </Typography>

            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>
              Sign up to get started
            </Typography>
          </Box>

          {/* Social buttons */}
          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            {[Google, GitHub, Apple].map((Icon, i) => (
              <Button
                key={i}
                fullWidth
                variant="outlined"
                startIcon={<Icon />}
                sx={{
                  py: 1.5,
                  borderColor: 'rgba(255,255,255,0.15)',
                  color: 'rgba(255,255,255,0.9)',
                  borderRadius: '12px',
                  textTransform: 'none'
                }}
              >
                Continue
              </Button>
            ))}
          </Box>

          <Divider sx={{ my: 3 }}>
            <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>
              OR REGISTER WITH EMAIL
            </Typography>
          </Divider>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: 'rgba(255,255,255,0.5)' }} />
                    </InputAdornment>
                  )
                }}
                sx={inputStyle}
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                name="email"
                type="email"
                placeholder="Email address"
                value={formData.email}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: 'rgba(255,255,255,0.5)' }} />
                    </InputAdornment>
                  )
                }}
                sx={inputStyle}
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: 'rgba(255,255,255,0.5)' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        sx={{ color: 'rgba(255,255,255,0.5)' }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                sx={inputStyle}
              />
            </Box>

            <FormControlLabel
              control={
                <Checkbox
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  sx={{ color: 'rgba(255,255,255,0.5)', '&.Mui-checked': { color: '#6366f1' } }}
                />
              }
              label={<Typography sx={{ color: 'rgba(255,255,255,0.7)' }}>I agree to terms</Typography>}
              sx={{ mb: 3 }}
            />

            <Button
              fullWidth
              type="submit"
              variant="contained"
              size="large"
              sx={{
                py: 1.6,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)',
                textTransform: 'none',
                fontWeight: 600
              }}
            >
              Sign Up
            </Button>
          </form>

          <Box sx={{ textAlign: 'center', mt: 3 }}>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)' }}>
              Already have an account?{' '}
              <Link href="/" sx={{ color: '#818cf8', fontWeight: 600 }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default RegistrationPage;
