import {
  Box,
  Card,
} from "@mui/material";
import { useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { showToast } from "src/utils/toastfy";
import { useSendResetEmailMutation } from "src/reduxServer/services/auth/auth";
import PageButton from "src/components/PageButton";
import PageTypography from "src/components/PageTypography/PageTypography";
import FormInput from "src/components/FormFields/FormFields";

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
    formState: { errors },
    control

  } = useForm<ForgotForm>({
    resolver: yupResolver(schema) as any
  });

  const onSubmit = async (data: ForgotForm) => {
    try {
      const body = { email: data.email };
      
      const res: any = await fetchSendResetEmail(body).unwrap();

      showToast("success", res?.msg || "OTP sent to your email");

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
        <PageTypography variant="h3" sx={{ fontWeight: 700 }}>
          {t("forgetPassword")}
        </PageTypography>

        <PageTypography sx={{ color: theme.palette.text.secondary, mt: 1, mb: 4 }}>
          {t("forgetPasswordCaption")}
        </PageTypography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <FormInput
            name="email"
            fullWidth
            label={t("email_address")}
            rules={{ required: t("email_required") }}
            type="email"
            control={control}
            sx={{
              mb: 3,
              "& .MuiInputBase-root": {
                backgroundColor: theme.palette.background.default
              }
            }}
          />

          <PageButton
            fullWidth
            variant="contained"
            type="submit"
            loading={isLoading}
                 sx={{
                py: 1.3,
                fontSize: '1rem',
                borderRadius: 1,
                textTransform: 'none',
                backgroundColor: theme.palette.primary.main,
                ':hover': { backgroundColor: theme.palette.primary.dark }
              }}
          >
            {
             t("reset_PassWord")}
          </PageButton>
        </form>
      </Card>
    </Box>
  );
};

export default ForgotPassword;
