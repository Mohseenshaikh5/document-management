import { Box, Card, Typography, TextField, Button, Stack } from "@mui/material";
import { useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router-dom";
import { useSendResetEmailMutation, useVerifyOtpMutation } from "src/reduxServer/services/auth/auth";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useRef } from "react";
import { showToast } from "src/utils/toastfy";
import PageButton from "src/components/PageButton";


interface OtpForm {
  otp: string;
}

const VerifyOtp = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();

  const location = useLocation() as { state: { email: string } };
  const email = location.state?.email;

  const [fetchSendResetEmail] = useSendResetEmailMutation();
const [fetchVerifyOtp,{isLoading}] = useVerifyOtpMutation();


  
  if (!email) {
    navigate("/account/forgetPassword");
    return null;
  }

  
  const schema = Yup.object({
    otp: Yup.string()
      .length(6, "OTP must be 6 digits")
      .required("Enter OTP"),
  });

  
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<OtpForm>({
    resolver: yupResolver(schema) as any,
    defaultValues: { otp: "" },
  });


  const otpValue = watch("otp");

  
  const inputRefs = Array.from({ length: 6 }, () => useRef<HTMLInputElement>(null));

  
  const handleOtpInput = (value: string, index: number) => {
    if (!/^\d?$/.test(value)) return;

    const current = otpValue.split("");
    current[index] = value;
    const updatedOtp = current.join("");
    setValue("otp", updatedOtp);

    if (value && index < 5) inputRefs[index + 1].current?.focus();
    if (!value && index > 0) inputRefs[index - 1].current?.focus();
  };

  
  const onSubmit = async ({ otp }: OtpForm) => {
    try {
      const body = { email, code:otp };
      const res = await fetchVerifyOtp({ email, code: otp }).unwrap();


      showToast("success", res.msg || "OTP verified successfully!");
      navigate("/account/resetPassword", {
        state: { email, code: otp },
      });
    } catch (err: any) {
      showToast("error", err?.data?.msg || "Invalid OTP");
    }
  };

  
  const handleResendOtp = async () => {
    try {
    const res =  await fetchSendResetEmail({ email }).unwrap();

      showToast("success",res?.msg || "OTP resent to your email!");
    } catch (err: any) {
      showToast("error", "Failed to resend OTP");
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
        backgroundColor: theme.palette.background.paper,
      }}
    >
      <Card
        sx={{
          width: 450,
          p: 5,
          borderRadius: 2,
          textAlign: "left",
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: 700 }}>
          {t("Verify OTP")}
        </Typography>

        <Typography sx={{ color: theme.palette.text.secondary, mt: 1, mb: 3 }}>
          {t("Enter the 6-digit code sent to your Email")}
        </Typography>

        
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack direction="row" spacing={2} justifyContent="center" mb={3}>
            {Array.from({ length: 6 }).map((_, index) => (
              <TextField
                key={index}
                inputRef={inputRefs[index]}
                value={otpValue[index] || ""}
            
                onChange={(e) => handleOtpInput(e.target.value, index)}
                inputProps={{
                  maxLength: 1,
                  style: { textAlign: "center", fontSize: "22px" },
                }}
                sx={{
                  width: 50,
                  "& .MuiInputBase-root": { height: 50 },
                }}
              />
            ))}
          </Stack>

          {errors.otp && (
            <Typography sx={{ color: "red", fontSize: 14, mb: 2 }}>
              {errors.otp.message}
            </Typography>
          )}

          <Typography sx={{ fontSize: 14, color: theme.palette.text.secondary, mb: 3 }}>
            {t("Didnt receive code?")}{" "}
            <span
              onClick={handleResendOtp}
              style={{
                color: theme.palette.primary.main,
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              {t("Resend OTP")}
            </span>
          </Typography>

          <PageButton
            fullWidth
            variant="contained"
            type="submit"
            loading={isLoading}
            sx={{
              py: 1.3,
              fontSize: "1rem",
              borderRadius: 1,
              textTransform: "none",
              backgroundColor: theme.palette.primary.main,
              ":hover": { backgroundColor: theme.palette.primary.dark },
            }}
          >
            {t("Verify OTP")}
          </PageButton>
        </form>
      </Card>
    </Box>
  );
};

export default VerifyOtp;
