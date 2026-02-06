import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Alert,
  Divider,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { fetchUserById } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadUserDetails();
  }, [id]);

  const loadUserDetails = async () => {
    try {
      setLoading(true);
      const data = await fetchUserById(id);
      setUser(data);
    } catch (err) {
      setError('Failed to load user details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate('/main');
  };

  if (loading) return <LoadingSpinner message="Loading user details..." />;

  if (error) {
    return (
      <Container maxWidth="md">
        <PaperWrapper>
          <Alert severity="error">{error}</Alert>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ mt: 3 }}
          >
            Back to List
          </Button>
        </PaperWrapper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Card
        elevation={6}
        sx={{
          borderRadius: 4,
          backgroundColor: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(14px)',
          border: '1px solid rgba(255,255,255,0.4)',
        }}
      >
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          {/* Back Button */}
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{
              mb: 3,
              borderRadius: 2,
              fontWeight: 600,
            }}
          >
            Back to List
          </Button>

          {/* Title */}
          <Typography
            variant="h4"
            fontWeight={700}
            gutterBottom
            sx={{
              background:
                'linear-gradient(90deg, #4f46e5, #6366f1)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            User Details
          </Typography>

          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={3}>
            {/* Name */}
            <Grid item xs={12}>
              <Typography variant="h5" fontWeight={600}>
                {user?.name}
              </Typography>
            </Grid>

            {/* Username */}
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">
                Username
              </Typography>
              <Typography>{user?.username}</Typography>
            </Grid>

            {/* Email */}
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">
                Email
              </Typography>
              <Typography>{user?.email}</Typography>
            </Grid>

            {/* Phone */}
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">
                Phone
              </Typography>
              <Typography>{user?.phone}</Typography>
            </Grid>

            {/* Website */}
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle2" color="text.secondary">
                Website
              </Typography>
              <Typography>{user?.website}</Typography>
            </Grid>

            {/* Address */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Address
              </Typography>
              <Typography>
                {user?.address?.street}, {user?.address?.suite}
              </Typography>
              <Typography>
                {user?.address?.city}, {user?.address?.zipcode}
              </Typography>
            </Grid>

            {/* Company */}
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Company
              </Typography>
              <Typography>{user?.company?.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {user?.company?.catchPhrase}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Container>
  );
};

/* Small reusable wrapper for error state */
const PaperWrapper = ({ children }) => (
  <Box
    sx={{
      mt: 6,
      p: 4,
      borderRadius: 4,
      backgroundColor: 'rgba(255,255,255,0.75)',
      backdropFilter: 'blur(12px)',
      border: '1px solid rgba(255,255,255,0.4)',
    }}
  >
    {children}
  </Box>
);

export default DetailPage;
