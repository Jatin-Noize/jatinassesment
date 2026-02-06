import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  CardActionArea,
  Box,
} from '@mui/material';

const UserCard = ({ user, onClick }) => {
  return (
    <Card
      sx={{
        mb: 2,
        borderRadius: 3,
        backgroundColor: 'rgba(255,255,255,0.7)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255,255,255,0.4)',
        transition: 'all 0.25s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0px 12px 30px rgba(0,0,0,0.12)',
        },
      }}
    >
      <CardActionArea
        onClick={onClick}
        sx={{
          borderRadius: 3,
        }}
      >
        <CardContent sx={{ px: 3, py: 2.5 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography
              variant="h6"
              fontWeight={600}
              sx={{
                lineHeight: 1.3,
              }}
            >
              {user.name}
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
            >
              {user.email}
            </Typography>

            {user.company?.name && (
              <Typography
                variant="caption"
                sx={{
                  mt: 0.5,
                  color: 'primary.main',
                  fontWeight: 500,
                }}
              >
                {user.company.name}
              </Typography>
            )}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default UserCard;
