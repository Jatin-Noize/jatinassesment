import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Button,
  Alert,
  Paper,
  Divider,
  Fade,
  Stack,
} from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import { useAuth } from '../context/AuthContext';
import { fetchUsers } from '../services/api';
import SearchBar from '../components/SearchBar';
import UserCard from '../components/UserCard';
import LoadingSpinner from '../components/LoadingSpinner';

const MainPage = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await fetchUsers();
      setUsers(data);
      setFilteredUsers(data);
    } catch {
      setError('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleUserClick = (userId) => {
    navigate(`/detail/${userId}`);
  };

  if (loading) return <LoadingSpinner message="Loading users..." />;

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
        <Fade in timeout={600}>
          <Paper
            elevation={10}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 4,
              backdropFilter: 'blur(16px)',
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.75))',
              border: '1px solid rgba(255,255,255,0.5)',
            }}
          >
            {/* Header */}
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
              spacing={2}
              mb={2}
            >
              <Stack direction="row" spacing={1.5} alignItems="center">
                <PeopleAltIcon
                  sx={{ fontSize: 36, color: '#4f46e5' }}
                />
                <Box>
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
                    Users Directory
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Browse, search & explore registered users
                  </Typography>
                </Box>
              </Stack>

              <Button
                variant="outlined"
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                sx={{
                  borderRadius: 3,
                  px: 3,
                  fontWeight: 600,
                  borderColor: '#6366f1',
                  color: '#4f46e5',
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-1px)',
                    backgroundColor: 'rgba(99,102,241,0.1)',
                    borderColor: '#4f46e5',
                  },
                }}
              >
                Logout
              </Button>
            </Stack>

            <Divider sx={{ mb: 3 }} />

            {/* Error */}
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {/* Search */}
            <SearchBar value={searchTerm} onChange={setSearchTerm} />

            {/* User List */}
            <Box sx={{ mt: 3 }}>
              {filteredUsers.length === 0 ? (
                <Fade in>
                  <Typography
                    color="text.secondary"
                    align="center"
                    sx={{ mt: 6, fontSize: 16 }}
                  >
                    😕 No users match your search
                  </Typography>
                </Fade>
              ) : (
                <Stack spacing={2}>
                  {filteredUsers.map((user) => (
                    <Fade in key={user.id} timeout={400}>
                      <Box
                        sx={{
                          transition: '0.25s',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                          },
                        }}
                      >
                        <UserCard
                          user={user}
                          onClick={() =>
                            handleUserClick(user.id)
                          }
                        />
                      </Box>
                    </Fade>
                  ))}
                </Stack>
              )}
            </Box>
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};

export default MainPage;
