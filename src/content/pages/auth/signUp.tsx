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
    first_name: string;
    last_name: string;
    mobile: string;
    email: string;
    gender: string;
    password: string;
}


const SignUpAuth = () => {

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
        first_name: Yup.string().required(t("firstName_required")),
        last_name: Yup.string().required(t("lastName_required")),
        mobile: Yup.string().required(t("mobileNo")),
        email: Yup.string().email(t("invalid_Email")).required(t("email_required")),
        gender: Yup.string().required(t("email_required")),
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
            first_name: data.first_name,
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
                    }}
                >
                    {/* Heading */}
                    <Typography variant="h3" fontWeight={700}>
                        {t("Sign_up")}
                    </Typography>

                    <Typography
                        variant="subtitle1"
                        sx={{ color: theme.palette.text.secondary, mt: 1, mb: 4 }}
                    >
                        {t("signUpTitle")}
                    </Typography>



                    <form onSubmit={handleSubmit(onSubmit)}>

                        <TextField
                            fullWidth
                            label={t("first_name")}
                            type="text"
                            variant="outlined"
                            {...register("first_name")}
                            error={Boolean(errors.first_name)}
                            helperText={errors.first_name?.message}
                            sx={{
                                mb: 3,
                                "& .MuiInputBase-root": {
                                    backgroundColor: theme.palette.background.default
                                }
                            }}
                        />

                                <TextField
                            fullWidth
                            label={t("last_name")}
                            type="text"
                            variant="outlined"
                            {...register("last_name")}
                            error={Boolean(errors.last_name)}
                            helperText={errors.last_name?.message}
                            sx={{
                                mb: 3,
                                "& .MuiInputBase-root": {
                                    backgroundColor: theme.palette.background.default
                                }
                            }}
                        />

                        
                    
                              <TextField
                            fullWidth
                            label={t("email_address")}
                            type="email"
                            variant="outlined"
                            {...register("email")}
                            error={Boolean(errors.email)}
                            helperText={errors.email?.message}
                            sx={{
                                mb: 3,
                                "& .MuiInputBase-root": {
                                    backgroundColor: theme.palette.background.default
                                }
                            }}
                        />

                                    <TextField
                            fullWidth
                            label={t("mobile")}
                            type="text"
                            variant="outlined"
                            {...register("mobile")}
                            error={Boolean(errors.mobile)}
                            helperText={errors.mobile?.message}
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
                            {isLoading ? `${t("Sign_up")}...` : t("Sign_up")}
                        </Button>
                    </form>
                        <Grid container alignItems="center" sx={{ mt: 1, mb: 3 }}>
                            <Grid item xs={12} sm={7}>

                            </Grid>

                            <Grid
                                item
                                xs={12}
                                // lg={5}
                                textAlign={{ xs: "center", sm: "center" }}
                            >
                                <Typography variant="h5">
                                    {t("signIn_Account")} 

                                <Link
                                    href="/account/login" underline="always"
                                    sx={{ color: theme.palette.primary.main }}>{t("Sign_in")}</Link>
                                    </Typography>
                            </Grid>
                        </Grid>
                </Card>
            </Box>
        </>
    );
};

export default SignUpAuth;
