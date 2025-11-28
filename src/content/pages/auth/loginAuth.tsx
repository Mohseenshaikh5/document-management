import {
  Box,
  Card,
  Typography,
  TextField,
  Button,
  Link,
  Grid
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { showToast } from "src/utils/toastfy";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material";
import { useLoginMutation } from "src/reduxServer/services/auth/auth";
import { loginSuccess } from "src/reduxServer/slices/userSlice";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useState } from "react";





interface LoginForm {
  username: string;
  password: string;
}


const LoginAuth = () => {

  const navigate = useNavigate()
  const theme = useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation()


  const [loginuser, { isLoading, error }] = useLoginMutation();
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword((prev) => !prev);
  };

  const schema = Yup.object({
    username: Yup.string().email(t("invalid_Email")).required(t("email_required")),
    password: Yup.string().required(t("password_required")),
  }).required();


  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginForm>({
    resolver: yupResolver(schema) as any
  });


  const onSubmit = async (data: LoginForm) => {
    const payload = {
      username: data.username,
      password: data.password,
      app: "admin",
    };

    try {
      const res: any = await loginuser(payload).unwrap();

      if (res.code === 200) {
        dispatch(loginSuccess({ user: res.user, token: res?.data?.access }));

        showToast("success", "Login Successfully");
        navigate("/dashboards/crypto");
      } else {
        showToast("error", res.message || "Login failed");
      }
    } catch (err: any) {
      showToast("error", err?.data?.message || "Invalid credentials");
    }
  };

  return (
    <>
      <Helmet>
        <title>Login - Auth</title>
      </Helmet>

      <Box
        sx={{
          width: "100%",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: theme.palette.background.paper,
          p: 2
        }}
      >
        <Card
          sx={{
            width: "100%",
            maxWidth: 500,
            p: 5,
            borderRadius: 1,
            // boxShadow: theme.shadows[3],
            // backgroundColor: theme.palette.background.paper
          }}
        >
          {/* Heading */}
          <Typography variant="h3" fontWeight={700}>
            {t("Sign_in")}
          </Typography>

          <Typography
            variant="subtitle1"
            sx={{ color: theme.palette.text.secondary, mt: 1, mb: 4 }}
          >
            {t("signTitle")}
          </Typography>



          <form onSubmit={handleSubmit(onSubmit)}>

            <TextField
              fullWidth
              label={t("email_address")}
              type="email"
              variant="outlined"
              {...register("username")}
              error={Boolean(errors.username)}
              helperText={errors.username?.message}
              sx={{
                mb: 3,
                "& .MuiInputBase-root": {
                  backgroundColor: theme.palette.background.default
                }
              }}
            />

            {/* Password */}
            <TextField
              fullWidth
              label={t("passWord")}
              type={showPassword ? "text" : "password"}
              variant="outlined"
              {...register("password")}
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
              sx={{
                mb: 2,
                "& .MuiInputBase-root": {
                  backgroundColor: theme.palette.background.default
                }
              }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleTogglePassword} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Grid container alignItems="center" sx={{ mt: 1, mb: 3 }}>
              <Grid item xs={12} sm={7}>

              </Grid>

              <Grid
                item
                xs={12}
                sm={5}
                textAlign={{ xs: "left", sm: "right" }}
              >
                <Link
                  href="/account/forgotPassword" underline="hover"
                  sx={{ color: theme.palette.primary.main }}>{t("forgetPasswordCaption")}</Link>
              </Grid>
            </Grid>


            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{
                mt: 1,
                py: 1.3,
                fontSize: "1rem",
                borderRadius: 1,
                textTransform: "none",
                backgroundColor: theme.palette.primary.main,
                ":hover": { backgroundColor: theme.palette.primary.dark }
              }}
            >
              {isLoading ? `${t("Sign_in")}...` : t("Sign_in")}
            </Button>
          </form>
          <Box mt={2}
            textAlign={{ xs: "center", sm: "center" }}

          >
            <Typography variant="h5">
              {t("creatAccount")}
              <Link
                href="/account/signUp" underline="always"
                sx={{ color: theme.palette.primary.main }}>{t("Sign_up")}</Link>
            </Typography>
          </Box>
        </Card>
      </Box>
    </>
  );
};

export default LoginAuth;
