import {
  Box,
  Card,
  Typography,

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
import { setAccessTkenSession, setAccountSession } from "../../../utils/session";
import PageButton from "src/components/PageButton";
import PageTypography from "src/components/PageTypography/PageTypography";
import FormInput from "src/components/FormFields/FormFields";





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
    formState: { errors },
    control
  } = useForm<LoginForm>({
    resolver: yupResolver(schema) as any
  });


  const onSubmit = async (data: LoginForm) => {
    const payload = {
      username: data.username,
      password: data.password,
    };

    try {
      const res: any = await loginuser(payload).unwrap();

      if (res?.code === 200) {
        dispatch(loginSuccess({ user: setAccountSession(res), token: setAccessTkenSession(res?.data?.access) }));
        showToast("success", res?.msg || "Login Successfully");
        navigate("/dashboards/crypto");
      } else {
        showToast("error", res?.msg || "Login failed");
      }
    } catch (err: any) {
      showToast("error", err?.data?.msg || "Login failed");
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
          }}
        >

          <PageTypography variant="h3" fontWeight={700}>
            {t("Sign_in")}
          </PageTypography>

          <PageTypography
            variant="subtitle1"
            sx={{ color: theme.palette.text.secondary, mt: 1, mb: 4 }}
          >
            {t("signTitle")}
          </PageTypography>



          <form onSubmit={handleSubmit(onSubmit)}>

            {/* <FormInput
              name="username"
              type="email"
              variant="outlined"
              rules={{ ...register("username") }}
              error={Boolean(errors.username)}
              helperText={errors.username?.message}
              control={control}
              sx={{
                mb: 3,
                "& .MuiInputBase-root": {
                  backgroundColor: theme.palette.background.default
                }
              }}
            /> */}

                           <FormInput
                                name="username"
                                label={t("email_address")}
                                type="email"
                                control={control}
                                rules={{ required: "email is Required" }}
                                  sx={{
                mb: 3,
                "& .MuiInputBase-root": {
                  backgroundColor: theme.palette.background.default
                }
              }}
                            />

            <FormInput
              name={"password"}
              label={t("passWord")}
              type={showPassword ? "text" : "password"}
               rules={{ required: "password is Required" }}
              control={control}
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


            <PageButton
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
              disabled={isLoading}
              loading={isLoading}
            >
              {isLoading ? `${t("Sign_in")}...` : t("Sign_in")}
            </PageButton>
          </form>
          <Box mt={2}
            textAlign={{ xs: "center", sm: "center" }}

          >
            <PageTypography variant="h5">
              {t("creatAccount")}
              <Link
                href="/account/signUp" underline="always"
                sx={{ color: theme.palette.primary.main }}>{t("Sign_up")}</Link>
            </PageTypography>
          </Box>
        </Card>
      </Box>
    </>
  );
};

export default LoginAuth;
