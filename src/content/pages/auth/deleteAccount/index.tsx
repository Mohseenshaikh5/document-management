import { useState } from "react";
// import Page from "components/Page"; // adjust path if needed
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Box,
} from "@mui/material";
import { apiPostUnsecure } from "src/utils/apis";
import { apiUrl } from "src/utils/apis";

const reasons = [
  "I am exercising my legal right to request permanent deletion of my account and associated personal data.",
  "I withdraw my consent to the processing of my personal information and request account removal.",
  "I request deletion of my account in accordance with applicable data protection and privacy laws.",
  "I no longer consent to the collection, storage, or processing of my personal data.",
  "I wish to terminate my agreement with the service provider and request full data erasure.",
  "I have concerns regarding compliance with data protection obligations.",
  "I request removal of all personal information associated with my account.",
  "I am exercising my right to erasure under relevant privacy regulations."
];


function DeleteAccount() {
  const [reason, setReason] = useState("");

  const handleDeleteAccount = () => {
  const body = {
    reason: reason,
    message: "No need for this account",
    email: "impathan007@gmail.com",
    password: "App@1234",
  };

  apiPostUnsecure(
    apiUrl.delete_account,
    body,
    (res) => {
      console.log("Account deleted successfully", res);
      alert("Account deleted successfully");
    },
    (err) => {
      console.error("Delete failed:", err);
      alert(err);
    }
  );
};


  return (
    // <Page title="Delete Account">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
        mt={5}
      >
        <Card sx={{ maxWidth: 500, width: "100%", p: 2 }}>
          <CardContent>
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Delete Your Account
            </Typography>

            <Typography variant="body2" color="text.secondary" mb={3}>
              This action is permanent. Please confirm your details before
              deleting your account.
            </Typography>

            {/* Reason Select */}
            <TextField
              select
              fullWidth
              label="Select Reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              margin="normal"
            >
              {reasons.map((item, index) => (
                <MenuItem key={index} value={item}>
                  {item}
                </MenuItem>
              ))}
            </TextField>

            {/* Message */}
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Message"
              margin="normal"
            />

            {/* Email */}
            <TextField
              fullWidth
              type="email"
              label="Email"
              margin="normal"
            />

            {/* Password */}
            <TextField
              fullWidth
              type="password"
              label="Password"
              margin="normal"
            />

            {/* Warning */}
            <Typography
              variant="caption"
              color="error"
              display="block"
              mt={2}
            >
              ⚠ This action cannot be undone.
            </Typography>

            {/* Button */}
            <Button
              variant="contained"
              color="error"
              fullWidth
              size="large"
              sx={{ mt: 3 }}
            >
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </Box>
    // </Page>
  );
}

export default DeleteAccount;
