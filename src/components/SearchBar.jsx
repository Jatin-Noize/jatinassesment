import React from 'react';
import {
  TextField,
  InputAdornment,
  IconButton,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Close';

const SearchBar = ({ value, onChange }) => {
  const hasValue = Boolean(value);

  return (
    <TextField
      fullWidth
      variant="outlined"
      placeholder="Search users by name or email…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon
              sx={{
                color: hasValue
                  ? 'primary.main'
                  : 'text.secondary',
                transition: '0.25s',
              }}
            />
          </InputAdornment>
        ),
        endAdornment: hasValue && (
          <InputAdornment position="end">
            <IconButton
              size="small"
              onClick={() => onChange('')}
              sx={{
                color: 'text.secondary',
                '&:hover': {
                  color: 'primary.main',
                },
              }}
            >
              <ClearIcon fontSize="small" />
            </IconButton>
          </InputAdornment>
        ),
      }}
      sx={{
        mb: 3,
        '& .MuiOutlinedInput-root': {
          borderRadius: 3,
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.75))',
          backdropFilter: 'blur(14px)',
          transition: '0.3s ease',
          '& fieldset': {
            borderColor: 'rgba(0,0,0,0.15)',
          },
          '&:hover': {
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
          },
          '&:hover fieldset': {
            borderColor: 'primary.main',
          },
          '&.Mui-focused': {
            boxShadow: '0 10px 30px rgba(79,70,229,0.25)',
          },
          '&.Mui-focused fieldset': {
            borderColor: 'primary.main',
            borderWidth: 2,
          },
        },
        '& input::placeholder': {
          color: 'text.secondary',
          opacity: 0.8,
        },
      }}
    />
  );
};

export default SearchBar;
