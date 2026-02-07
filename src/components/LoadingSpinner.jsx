import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
   <div className='flex justify-center items-center'> <Box
      sx={{
        minHeight: '220px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        sx={{
          px: 4,
          py: 3,
          borderRadius: 4,
          textAlign: 'center',
          backgroundColor: 'rgba(255,255,255,0.75)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.4)',
          boxShadow: '0px 10px 30px rgba(0,0,0,0.12)',
        }}
      >
        <CircularProgress
          size={48}
          thickness={4}
          sx={{
            color: 'primary.main',
          }}
        />
        <Typography
          variant="body1"
          sx={{
            mt: 2,
            fontWeight: 500,
            color: 'text.secondary',
          }}
        >
          {message}
        </Typography>
      </Box>
    </Box></div>
  );
};

export default LoadingSpinner;
