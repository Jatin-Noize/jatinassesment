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
} from '@mui/material';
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
    } catch (err) {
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
    <Container maxWidth="md">
      <Paper
        elevation={6}
        sx={{
          p: { xs: 2.5, md: 4 },
          borderRadius: 4,
          backgroundColor: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.4)',
        }}
      >
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 2,
          }}
        >
          <Box>
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                background:
                  'linear-gradient(90deg, #4f46e5, #6366f1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Users
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Browse and search registered users
            </Typography>
          </Box>

          <Button
            variant="outlined"
            onClick={handleLogout}
            sx={{
              borderRadius: 2,
              px: 2.5,
              fontWeight: 600,
              borderColor: '#6366f1',
              color: '#4f46e5',
              '&:hover': {
                backgroundColor: 'rgba(99,102,241,0.08)',
                borderColor: '#4f46e5',
              },
            }}
          >
            Logout
          </Button>
        </Box>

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
            <Typography
              color="text.secondary"
              align="center"
              sx={{ mt: 4 }}
            >
              No users found
            </Typography>
          ) : (
            filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onClick={() => handleUserClick(user.id)}
              />
            ))
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default MainPage;
