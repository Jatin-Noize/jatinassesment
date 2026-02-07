import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  CardActionArea,
  Box,
  Avatar,
  Stack,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import BusinessIcon from '@mui/icons-material/Business';

const UserCard = ({ user, onClick }) => {
  return (
    <Card
      sx={{
        position: 'relative',
        borderRadius: 3,
        overflow: 'hidden',
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.75))',
        backdropFilter: 'blur(14px)',
        border: '1px solid rgba(255,255,255,0.5)',
        transition: '0.3s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: '0 16px 40px rgba(0,0,0,0.15)',
        },
        '&:hover::before': {
          opacity: 1,
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          left: 0,
          top: 0,
          width: '5px',
          height: '100%',
          background:
            'linear-gradient(180deg, #4f46e5, #6366f1)',
          opacity: 0,
          transition: '0.3s',
        },
      }}
    >
      <CardActionArea
        onClick={onClick}
        sx={{ borderRadius: 3 }}
      >
        <CardContent sx={{ px: 3, py: 2.5 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            {/* Avatar */}
            <Avatar
              sx={{
                bgcolor: '#6366f1',
                fontWeight: 700,
                width: 48,
                height: 48,
              }}
            >
              {user?.name?.charAt(0)}
            </Avatar>

            {/* Info */}
            <Box sx={{ flex: 1 }}>
              <Typography
                variant="h6"
                fontWeight={700}
                sx={{ lineHeight: 1.2 }}
              >
                {user.name}
              </Typography>

              <Stack
                direction="row"
                spacing={0.5}
                alignItems="center"
                sx={{ mt: 0.3 }}
              >
                <EmailIcon
                  sx={{ fontSize: 16, color: 'text.secondary' }}
                />
                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  {user.email}
                </Typography>
              </Stack>

              {user.company?.name && (
                <Stack
                  direction="row"
                  spacing={0.5}
                  alignItems="center"
                  sx={{ mt: 0.4 }}
                >
                  <BusinessIcon
                    sx={{ fontSize: 16, color: '#6366f1' }}
                  />
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 600,
                      color: '#4f46e5',
                    }}
                  >
                    {user.company.name}
                  </Typography>
                </Stack>
              )}
            </Box>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default UserCard;
