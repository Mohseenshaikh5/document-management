import {
    Box,
    Card,
    TextField,
    Button,
    Link,
    Grid,
    Stack,
    FormControlLabel,
    Radio,
    RadioGroup,
    Container,
} from "@mui/material";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Controller } from "react-hook-form";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { showToast } from "src/utils/toastfy";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { useSignUpMutation } from "src/reduxServer/services/auth/auth";
import PageTypography from "src/components/PageTypography/PageTypography";
import FormInput from "src/components/FormFields/FormFields";
import PageButton from "src/components/PageButton";





interface LoginForm {
    first_name: string;
    last_name: string;
    mobile: string;
    email: string;
    gender: string;
    password: string;
    female: string;
    male: string

}


const SignUpAuth = () => {

    const navigate = useNavigate()
    const theme = useTheme();
    const dispatch = useDispatch();
    const { t } = useTranslation()


    const [signUpUser, { isLoading, error }] = useSignUpMutation();
    const [showPassword, setShowPassword] = useState(false);

    const handleTogglePassword = () => {
        setShowPassword((prev) => !prev);
    };

    const schema = Yup.object({
        first_name: Yup.string().required(t("firstName_required")),
        last_name: Yup.string().required(t("lastName_required")),
        mobile: Yup.string().required(t("mobileNo_required")),
        email: Yup.string().email(t("invalid_Email")).required(t("email_required")),
        gender: Yup.string().required(t("gender required")),
        password: Yup.string().required(t("password_required")),
    }).required();


    const {
        register,
        handleSubmit,
        formState: { errors },
        control,
    } = useForm<LoginForm>({
        resolver: yupResolver(schema) as any
    });


    const onSubmit = async (data: LoginForm) => {
        const payload = {
            first_name: data.first_name,
            last_name: data.last_name,
            mobile: data.mobile,
            email: data.email,
            password: data.password,
            gender: data.gender

        };

        try {
            const res: any = await signUpUser(payload).unwrap();

            if (res.code === 200) {

                showToast("success", res.msg || "Account created successfully");
                navigate("/account/login");
            } else {
                showToast("error", res.msg || "SignUp failed");
            }
        } catch (err: any) {
            showToast("error", err?.data?.msg || " Invalid Details");
        }
    };

    return (
        <>
            <Helmet>
                <title>SignUp - Auth</title>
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
                    <PageTypography variant="h3" fontWeight={700}>
                        {t("Sign_up")}
                    </PageTypography>

                    <PageTypography
                        variant="subtitle1"
                        sx={{ color: theme.palette.text.secondary, mt: 1, mb: 4 }}
                    >
                        {t("signUpTitle")}
                    </PageTypography>



                    <form onSubmit={handleSubmit(onSubmit)}>

                        <FormInput
                            name={"first_name"}
                            label={t("first_name")}
                            type="text"
                            variant="outlined"
                            rules={{ ...register("first_name") }}
                            control={control}
                            sx={{
                                mb: 3,
                                "& .MuiInputBase-root": {
                                    backgroundColor: theme.palette.background.default
                                }
                            }}
                        />

                        <FormInput
                            name={"last_name"}
                            label={t("last_name")}
                            type="text"
                            variant="outlined"
                            rules={{ ...register("last_name") }}
                            control={control}
                            sx={{
                                mb: 3,
                                "& .MuiInputBase-root": {
                                    backgroundColor: theme.palette.background.default
                                }
                            }}
                        />



                        <FormInput
                            name={"email"}
                            label={t("email_address")}
                            type="email"
                            variant="outlined"
                            rules={{ ...register("email") }}
                            control={control}
                            sx={{
                                mb: 3,
                                "& .MuiInputBase-root": {
                                    backgroundColor: theme.palette.background.default
                                }
                            }}
                        />

                        <FormInput
                            name={"mobile"}
                            label={t("mobile")}
                            type="text"
                            variant="outlined"
                            rules={{ ...register("mobile") }}
                            control={control}
                            sx={{
                                mb: 3,
                                "& .MuiInputBase-root": {
                                    backgroundColor: theme.palette.background.default
                                }
                            }}
                        />
                            

                        <FormInput
                            name={"mobile"}
                            label={t("mobile")}
                            type="text"
                            variant="outlined"
                            rules={{ ...register("mobile") }}
                            control={control}
                            sx={{
                                mb: 3,
                                "& .MuiInputBase-root": {
                                    backgroundColor: theme.palette.background.default
                                }
                            }}
                        />

                        {/* Password */}
                        <FormInput
                            name={"password"}
                            label={t("passWord")}
                            type={showPassword ? "text" : "password"}
                            variant="outlined"
                            rules={{ ...register("password") }}
                            error={Boolean(errors.password)}
                            helperText={errors.password?.message}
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

                        <Stack spacing={2}>
                            <label>{t("Gender")}</label>

                            <Controller
                                name="gender"
                                control={control}
                                rules={{ required: t("Gender is required") }}
                                render={({ field }) => (
                                    <RadioGroup {...field} row>
                                        <FormControlLabel
                                            value="M"
                                            control={<Radio />}
                                            label={t("Male")}
                                        />
                                        <FormControlLabel
                                            value="F"
                                            control={<Radio />}
                                            label={t("Female")}
                                        />
                                    </RadioGroup>
                                )}
                            />

                            {errors.gender && (
                                <PageTypography color="error">
                                    {errors.gender.message}
                                </PageTypography>
                            )}
                        </Stack>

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
                        >
                            {isLoading ? `${t("Sign_up")}...` : t("Sign_up")}
                        </PageButton>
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
                            <PageTypography variant="h5">
                                {t("signIn_Account")}

                                <Link
                                    href="/account/login" underline="always"
                                    sx={{ color: theme.palette.primary.main }}>{t("Sign_in")}</Link>
                            </PageTypography>
                        </Grid>
                    </Grid>
                </Card>
            
        </Box >
            
        </>
    );
};

export default SignUpAuth;
