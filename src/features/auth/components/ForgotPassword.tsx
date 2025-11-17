import React, { useState } from 'react';
import { Box, TextField, Button, Typography, Alert, Fade } from '@mui/material';
import { useParams } from 'react-router-dom';
import { FORGOT_PASSWORD_CONTENT, LOGIN_CONTENT } from '@utils/uiContent';
import { useGenerateOtpMutation } from '@api/endpoints/userApi';
import OTPVerification from '@features/auth/components/OTPVerification/OTPVerification';
interface ForgotPasswordProps {
  onBackToLogin: () => void;
  onResetSuccess: (email: string) => void;
}

const ForgotPassword = ({ onBackToLogin, onResetSuccess }: ForgotPasswordProps) => {
  const { type } = useParams(); // Gets type from URL (forgot or reset)
  const [generateOtp] = useGenerateOtpMutation(); //Prepares the API call to send OTP

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showOtp, setShowOtp] = useState(false);

  const otpGenerateHandler = async (e: React.FormEvent) => {
    e.preventDefault(); //Prevent form from refreshing page on submit.
    setError('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    } //Validate email using regex. If invalid, show error.

    try {
      setLoading(true); //Set loading to true before sending OTP

      const res = await generateOtp({ email, verify: true }).unwrap(); //Calls the API to generate OTP and extracts the response

      if (res.status_code === 200) {
        setSuccess(true);

        setTimeout(() => {
          setShowOtp(true); //  SHOW OTP SCREEN
          onResetSuccess(email);
        }, 800);
      } else {
        setError(res.message || 'Something went wrong');
      }
    } catch (err: any) {
      setError(err?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };
  const resendOtpHandler = async () => {
    await generateOtp({ email, verify: true });
  }; //Just calls the same OTP generation API again if user clicks "Resend OTP"

  const handleVerifySuccess = (otp: string) => {
    console.log('OTP Verified:', otp);
    alert('Otp verified!');
  };

  if (showOtp) {
    return (
      <OTPVerification
        email={email}
        onVerifySuccess={handleVerifySuccess}
        resendOtpHandler={resendOtpHandler}
        onBack={() => setShowOtp(false)}
        mode="forgot"
      />
    );
  }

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
            {type === 'reset' ? LOGIN_CONTENT.BUTTON_CHANGE_PASSWORD : 'Forgot Password?'}
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#666' }}>
            {type === 'reset'
              ? FORGOT_PASSWORD_CONTENT.DESCRIPTION_VERIFY
              : FORGOT_PASSWORD_CONTENT.DESCRIPTION_REQUEST}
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

        {/* Success Alert */}
        {success && (
          <Fade in>
            <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
              Verification code sent successfully! Redirecting...
            </Alert>
          </Fade>
        )}

        {/* Form */}
        <Box component="form" onSubmit={otpGenerateHandler}>
          {/* Email Field */}
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontSize: 14, color: '#1a1a1a', mb: 1, fontWeight: 500 }}>
              Email Address
            </Typography>
            <TextField
              fullWidth
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              autoFocus
              placeholder="Enter your email address"
              variant="outlined"
              disabled={success}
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
            />
          </Box>

          {/* Submit Button */}
          <Button
            fullWidth
            type="submit"
            variant="contained"
            disabled={loading || success}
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
            {loading ? 'Sending Code...' : success ? 'Code Sent!' : 'Send OTP Code'}
          </Button>

          {/* Back to Login */}
          <Box sx={{ textAlign: 'center', mt: 2 }}>
            <Button
              size="small"
              onClick={onBackToLogin}
              disabled={loading || success}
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

export default ForgotPassword;
