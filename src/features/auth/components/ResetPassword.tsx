import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Alert,
  Fade,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useGenerateOtpMutation } from '@api/endpoints/userApi';
import { EMAIL_PATTERNS } from '@utils/constants';

interface ResetPasswordProps {
  email: string;
  onResetSuccess: () => void;
  onBackToLogin: () => void;
}

const ResetPassword = ({ email, onResetSuccess, onBackToLogin }: ResetPasswordProps) => {
  const generateOtpMutation = useGenerateOtpMutation();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Validate passwords
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long.');
      setLoading(false);
      return;
    }

    const isValidEmail = EMAIL_PATTERNS.some((pattern) => pattern.test(email));

    if (!isValidEmail) {
      setError('Please use your official CredRight or Caspian email address.');
      setLoading(false);
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match. Please try again.');
      setLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onResetSuccess();
    }, 800);
  };

  const otpGenerateHandler = () => {
    const res: any = generateOtpMutation({ email, verify: true });
    if (res.status_code === 200) {
      console.log('');
    }
    navigate('/otp-verification');
  };

  return (
    <Fade in>
      <Box>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            sx={{
              fontSize: 28,
              fontWeight: 700,
              color: '#1a1a1a',
              mb: 1,
            }}
          >
            Reset Password
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#666' }}>
            Create a new password for {email}
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Fade in>
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {error}
            </Alert>
          </Fade>
        )}

        {/* Form */}
        <Box component="form" onSubmit={handleSubmit}>
          {/* New Password Field */}
          <Box sx={{ mb: 2.5 }}>
            <Typography sx={{ fontSize: 14, color: '#1a1a1a', mb: 1, fontWeight: 500 }}>
              New Password
            </Typography>
            <TextField
              fullWidth
              type={showNewPassword ? 'text' : 'password'}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              autoFocus
              placeholder="Enter new password"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'white',
                  borderRadius: 3,
                  '& fieldset': {
                    borderColor: 'transparent',
                  },
                  '&:hover fieldset': {
                    borderColor: '#1565c0',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#1565c0',
                  },
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      edge="end"
                      size="small"
                    >
                      {showNewPassword ? (
                        <VisibilityOff fontSize="small" />
                      ) : (
                        <Visibility fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Confirm Password Field */}
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontSize: 14, color: '#1a1a1a', mb: 1, fontWeight: 500 }}>
              Confirm Password
            </Typography>
            <TextField
              fullWidth
              type={showConfirmPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              placeholder="Re-enter new password"
              variant="outlined"
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'white',
                  borderRadius: 3,
                  '& fieldset': {
                    borderColor: 'transparent',
                  },
                  '&:hover fieldset': {
                    borderColor: '#1565c0',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#1565c0',
                  },
                },
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      edge="end"
                      size="small"
                    >
                      {showConfirmPassword ? (
                        <VisibilityOff fontSize="small" />
                      ) : (
                        <Visibility fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Submit Button */}
          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={loading}
            onClick={() => otpGenerateHandler()}
            sx={{
              py: 1.5,
              mb: 2,
              borderRadius: 3,
              textTransform: 'none',
              fontSize: 16,
              fontWeight: 600,
              bgcolor: '#1565c0',
              boxShadow: 'none',
              '&:hover': {
                bgcolor: '#0d47a1',
                boxShadow: 'none',
              },
            }}
          >
            {loading ? 'Resetting Password...' : 'Reset Password'}
          </Button>

          {/* Back to Login */}
          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Button
              size="small"
              onClick={onBackToLogin}
              disabled={loading}
              sx={{
                textTransform: 'none',
                color: '#1565c0',
                fontSize: 13,
                '&:hover': {
                  background: 'transparent',
                  textDecoration: 'underline',
                },
              }}
            >
              ← Back to Login
            </Button>
          </Box>
        </Box>
      </Box>
    </Fade>
  );
};

export default ResetPassword;
