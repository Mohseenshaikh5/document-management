import {
  Box,
  Card,
  Container,
  Typography,
  TextField,
  Button
} from "@mui/material";
import { Formik } from "formik";
import * as Yup from "yup";
import { useTheme } from "@mui/material";
import { useTranslation } from "react-i18next";


const ForgotPassword = () => {
  const theme = useTheme()
  const {t} = useTranslation()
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
          borderRadius: 1,
          // boxShadow: theme.shadows[3],
          // backgroundColor: theme.palette.background.paper
        }}
      >
        <Typography variant="h3"
          sx={{ fontWeight: theme.typography.fontWeightBold }}
        >
          {t("forgetPassword")}
        </Typography>

        <Typography
          sx={{ color: theme.palette.text.secondary, mt: 1, mb: 4 }}

        >
          {t("forgetPasswordCaption")}
        </Typography>

        <Formik
          initialValues={{ email: "" }}
          validationSchema={Yup.object({
            email: Yup.string()
              .email(t("invalid_Email"))
              .required(t("email_required")),
          })}
          onSubmit={(values) => {
            console.log("Password reset email:", values);
          }}
        >
          {({
            handleSubmit,
            handleChange,
            touched,
            errors
          }) => (
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label={t("email_address")}
                name="email"
                onChange={handleChange}
                error={Boolean(touched.email && errors.email)}
                helperText={touched.email && errors.email}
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
                {t("reset_PassWord")}
              </Button>
            </form>
          )}
        </Formik>
      </Card>
    </Box>
  );
};

export default ForgotPassword;
