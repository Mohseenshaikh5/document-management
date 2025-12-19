import {
  Box,
  Card,
  Typography,
  TextField,
  Button
} from "@mui/material";
import { useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { showToast } from "src/utils/toastfy";
import { useSendResetEmailMutation } from "src/reduxServer/services/auth/auth";

interface ForgotForm {
  email: string;
}

const ForgotPassword = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { t } = useTranslation();

  
  const [fetchSendResetEmail, { isLoading }] = useSendResetEmailMutation();

  const schema = Yup.object({
    email: Yup.string()
      .email(t("invalid_Email"))
      .required(t("email_required"))
  }).required();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotForm>({
    resolver: yupResolver(schema) as any
  });

  const onSubmit = async (data: ForgotForm) => {
    try {
      const body = { email: data.email };

      
      const res: any = await fetchSendResetEmail(body).unwrap();

      showToast("success", "OTP sent to your email");

      navigate("/account/verifyOtp", {
        state: { email: data.email }
      });
    } catch (err: any) {
      showToast("error", err?.data?.msg || "Failed to send OTP");
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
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
        <Typography variant="h3" sx={{ fontWeight: 700 }}>
          {t("forgetPassword")}
        </Typography>

        <Typography sx={{ color: theme.palette.text.secondary, mt: 1, mb: 4 }}>
          {t("forgetPasswordCaption")}
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <TextField
            fullWidth
            label={t("email_address")}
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

          <Button
            fullWidth
            variant="contained"
            type="submit"
            disabled={isLoading}
            sx={{
              py: 1.3,
              fontSize: "1rem",
              borderRadius: 1,
              textTransform: "none",
              backgroundColor: theme.palette.primary.main,
              ":hover": { backgroundColor: theme.palette.primary.dark }
            }}
          >
            {isLoading ? "Sending..." : t("reset_PassWord")}
          </Button>
        </form>
      </Card>
    </Box>
  );
};

export default ForgotPassword;
