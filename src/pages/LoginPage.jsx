import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validatePhoneNumber, mockLogin } from '../utils/validation';
import {
  TextField,
  Button,
  Container,
  Box,
  Typography,
  Alert,
  Paper,
} from '@mui/material';

const LoginPage = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const validation = validatePhoneNumber(phoneNumber);
    if (!validation.isValid) {
      setError(validation.error);
      return;
    }

    if (!mockLogin(phoneNumber)) {
      setError('Invalid phone number. Use +254712345678 for demo.');
      return;
    }

    login(phoneNumber);
    navigate('/main');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 50%, #eef2ff 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={10}
          sx={{
            p: 4,
            borderRadius: 4,
            backdropFilter: 'blur(14px)',
            backgroundColor: 'rgba(255,255,255,0.75)',
            border: '1px solid rgba(255,255,255,0.4)',
          }}
        >
          <Box textAlign="center" mb={3}>
            <Typography variant="h4" fontWeight={700}>
              Welcome Back
            </Typography>
            <Typography color="text.secondary">
              Sign in to continue
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="phone"
              label="Phone Number"
              placeholder="+254712345678"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              autoFocus
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 2,
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              sx={{
                mt: 3,
                py: 1.4,
                borderRadius: 2,
                fontWeight: 600,
                background:
                  'linear-gradient(90deg, #4f46e5, #6366f1)',
                boxShadow: '0px 8px 20px rgba(99,102,241,0.3)',
                '&:hover': {
                  background:
                    'linear-gradient(90deg, #4338ca, #4f46e5)',
                  boxShadow: '0px 10px 25px rgba(99,102,241,0.45)',
                },
              }}
            >
              Login
            </Button>

            <Typography
              variant="body2"
              color="text.secondary"
              align="center"
              sx={{ mt: 2 }}
            >
              Demo Login: <strong>+254712345678</strong>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default LoginPage;
