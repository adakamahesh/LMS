import React, { useState } from 'react';
import { Box, Paper, Fade } from '@mui/material';
import OTPVerification from '@features/auth/components/OTPVerification/OTPVerification';
import ForgotPassword from '@features/auth/components/ForgotPassword';
import ResetPassword from '@features/auth/components/ResetPassword';
import { useNavigate } from 'react-router-dom';
import styles from '@features/auth/pages/ForgotPasswordPage/ForgotPasswordPage.module.scss';

const ForgotPasswordPage: React.FC = () => {
  const [step, setStep] = useState<'forgot' | 'reset-otp' | 'reset-password'>('forgot');
  const [resetEmail, setResetEmail] = useState('');
  const navigate = useNavigate();

  const handleResetCodeSent = (email: string) => {
    setResetEmail(email);
    setStep('reset-otp');
  };

  const handleResetOTPVerified = () => {
    setStep('reset-password');
  };

  const handlePasswordResetSuccess = () => {
    navigate('/login');
  };

  const handleBackToLogin = () => {
    navigate('/login');
  };

  const handleResendOTP = () => {
    // To do
  };

  return (
    <Box
      className={`min-h-screen flex items-center justify-center bg-gray-50 p-1 ${styles.forgotPasswordPage}`}
    >
      <Fade in timeout={600}>
        <Paper elevation={0} className={styles.forgotPaper} sx={{ maxWidth: '530px' }}>
          {step === 'forgot' && (
            <ForgotPassword
              onResetSuccess={handleResetCodeSent}
              onBackToLogin={handleBackToLogin}
            />
          )}

          {step === 'reset-otp' && (
            <OTPVerification
              email={resetEmail}
              onVerifySuccess={handleResetOTPVerified}
              resendOtpHandler={handleResendOTP}
              onBack={handleBackToLogin}
            />
          )}

          {step === 'reset-password' && (
            <ResetPassword
              email={resetEmail}
              onResetSuccess={handlePasswordResetSuccess}
              onBackToLogin={handleBackToLogin}
            />
          )}
        </Paper>
      </Fade>
    </Box>
  );
};

export default ForgotPasswordPage;
