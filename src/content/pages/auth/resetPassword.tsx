import {
  Box,
  Card,
  IconButton,
  InputAdornment
} from '@mui/material';
import { RemoveFromQueue, Visibility, VisibilityOff } from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { useTheme } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { showToast } from 'src/utils/toastfy';
import { useResetPasswordMutation } from 'src/reduxServer/services/auth/auth';
import { useTranslation } from 'react-i18next';
import PageTypography from 'src/components/PageTypography/PageTypography';
import FormInput from 'src/components/FormFields/FormFields';
import PageButton from 'src/components/PageButton';

interface ResetForm {
  password: string;
  confirmPassword: string;
}

const ResetPassword = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();


  const [fetchResetPassword, { isLoading }] = useResetPasswordMutation();

  const location = useLocation() as { state: { email: string; code: string } };
  const email = location.state?.email;
  const code = location.state?.code;

  useEffect(() => {
    if (!email || !code) navigate('/account/forgetPassword');
  }, [email, code, navigate]);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const schema = Yup.object({
    password: Yup.string()
      .min(6, t('Password min'))
      .required(t('Password required')),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password')], t('Password_not_match'))
      .required(t('Confirm password required'))
  });

  const {
    register,
    handleSubmit,
    formState: { errors }, control
  } = useForm<ResetForm>({
    resolver: yupResolver(schema) as any
  });


  const onSubmit = async (data: ResetForm) => {
    try {
      const body = { email, code, password: data.password };
      const res: any = await fetchResetPassword(body).unwrap();

      showToast('success', t('Password updated successfully'));
      setTimeout(() => navigate('/account/login'), 1200);
    } catch (err: any) {
      showToast('error', err?.data?.msg || t('Something went wrong'));
    }
  };

  if (!email || !code) return null;

  return (
    <>
      <Helmet>
        <title>Reset Password</title>
      </Helmet>

      <Box
        sx={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: theme.palette.background.paper
        }}
      >
        <Card
          sx={{
            width: 450,
            p: 5,
            borderRadius: 1
          }}
        >
          <PageTypography variant="h3" fontWeight={700}>
            {t('Reset Password')}
          </PageTypography>

          <PageTypography
            sx={{ color: theme.palette.text.secondary, mt: 1, mb: 4 }}
          >
            {t('Enter new password')}
          </PageTypography>

          <form onSubmit={handleSubmit(onSubmit)}>

            <FormInput
              name={"password"}
              label={t('New password')}
              type={showPassword ? 'text' : 'password'}
              variant="outlined"
              rules={{ ...register('password') }}
              control={control}
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
              sx={{
                mb: 3,
                '& .MuiInputBase-root': {
                  backgroundColor: theme.palette.background.default
                },
                '& input::-ms-reveal': { display: 'none' },
                '& input::-ms-clear': { display: 'none' }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />


            <FormInput
              name={"confirmPassword"}
              label={t('Confirm password')}
              type={showConfirmPassword ? 'text' : 'password'}
              variant="outlined"
              rules={{ ...register('confirmPassword') }}
              control={control}
              error={Boolean(errors.confirmPassword)}
              helperText={errors.confirmPassword?.message}
              sx={{
                mb: 3,
                '& .MuiInputBase-root': {
                  backgroundColor: theme.palette.background.default
                },
                '& input::-ms-reveal': { display: 'none' },
                '& input::-ms-clear': { display: 'none' }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      edge="end"
                    >
                      {showConfirmPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <PageButton
              fullWidth
              variant="contained"
              type="submit"
              disabled={isLoading}
              sx={{
                py: 1.3,
                fontSize: '1rem',
                borderRadius: 1,
                textTransform: 'none',
                backgroundColor: theme.palette.primary.main,
                ':hover': { backgroundColor: theme.palette.primary.dark }
              }}
            >
              {isLoading ? 'Updating...' : t('reset_PassWord')}
            </PageButton>
          </form>
        </Card>
      </Box>
    </>
  );
};

export default ResetPassword;
