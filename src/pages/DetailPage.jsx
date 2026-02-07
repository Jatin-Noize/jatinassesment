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
  Avatar,
  Fade,
  Stack,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LanguageIcon from '@mui/icons-material/Language';
import BusinessIcon from '@mui/icons-material/Business';
import LocationOnIcon from '@mui/icons-material/LocationOn';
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
    } catch {
      setError('Failed to load user details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => navigate('/main');

  if (loading) return <LoadingSpinner message="Loading user details..." />;

  if (error) {
    return (
      <Container maxWidth="md">
        <Box
          sx={{
            mt: 6,
            p: 4,
            borderRadius: 4,
            background: 'rgba(255,255,255,0.8)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <Alert severity="error">{error}</Alert>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ mt: 3 }}
          >
            Back to List
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: 6,
        background:
          'linear-gradient(135deg, #eef2ff 0%, #f8fafc 100%)',
      }}
    >
      <Container maxWidth="md">
        <Fade in timeout={500}>
          <Card
            elevation={10}
            sx={{
              borderRadius: 4,
              backdropFilter: 'blur(18px)',
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.75))',
              transition: '0.3s',
              '&:hover': {
                transform: 'translateY(-4px)',
              },
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              {/* Back */}
              <Button
                startIcon={<ArrowBackIcon />}
                onClick={handleBack}
                sx={{ mb: 3, fontWeight: 600 }}
              >
                Back to Users
              </Button>

              {/* Header */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={3}
                alignItems="center"
                mb={3}
              >
                <Avatar
                  sx={{
                    width: 88,
                    height: 88,
                    bgcolor: '#6366f1',
                    fontSize: 40,
                    fontWeight: 700,
                  }}
                >
                  {user?.name?.charAt(0)}
                </Avatar>

                <Box textAlign={{ xs: 'center', sm: 'left' }}>
                  <Typography
                    variant="h4"
                    fontWeight={800}
                    sx={{
                      background:
                        'linear-gradient(90deg, #4f46e5, #6366f1)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    {user?.name}
                  </Typography>
                  <Typography color="text.secondary">
                    @{user?.username}
                  </Typography>
                </Box>
              </Stack>

              <Divider sx={{ mb: 4 }} />

              {/* Info Grid */}
              <Grid container spacing={3}>
                <InfoItem
                  icon={<EmailIcon />}
                  label="Email"
                  value={user?.email}
                />
                <InfoItem
                  icon={<PhoneIcon />}
                  label="Phone"
                  value={user?.phone}
                />
                <InfoItem
                  icon={<LanguageIcon />}
                  label="Website"
                  value={user?.website}
                />

                <Grid item xs={12}>
                  <Divider sx={{ my: 2 }} />
                </Grid>

                <Grid item xs={12}>
                  <SectionTitle icon={<LocationOnIcon />}>
                    Address
                  </SectionTitle>
                  <Typography>
                    {user?.address?.street},{' '}
                    {user?.address?.suite}
                  </Typography>
                  <Typography color="text.secondary">
                    {user?.address?.city} –{' '}
                    {user?.address?.zipcode}
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Divider sx={{ my: 2 }} />
                </Grid>

                <Grid item xs={12}>
                  <SectionTitle icon={<BusinessIcon />}>
                    Company
                  </SectionTitle>
                  <Typography fontWeight={600}>
                    {user?.company?.name}
                  </Typography>
                  <Typography color="text.secondary">
                    {user?.company?.catchPhrase}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Fade>
      </Container>
    </Box>
  );
};

/* Reusable info item */
const InfoItem = ({ icon, label, value }) => (
  <Grid item xs={12} sm={6}>
    <Stack direction="row" spacing={1.5} alignItems="center">
      <Box sx={{ color: '#6366f1' }}>{icon}</Box>
      <Box>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
        <Typography>{value}</Typography>
      </Box>
    </Stack>
  </Grid>
);

/* Section title */
const SectionTitle = ({ icon, children }) => (
  <Stack direction="row" spacing={1} alignItems="center" mb={1}>
    <Box sx={{ color: '#6366f1' }}>{icon}</Box>
    <Typography variant="h6" fontWeight={700}>
      {children}
    </Typography>
  </Stack>
);

export default DetailPage;
