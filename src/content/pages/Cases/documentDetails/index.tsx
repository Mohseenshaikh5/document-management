import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  Divider,
  IconButton
} from "@mui/material";

import detailsPDF from 'src/assets/document/Employee_Contract_Demo.pdf'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';


export const DocumentDetailsScreeen = () => {
    const navigate = useNavigate()

  return (
    <>
<Box display="flex" alignItems="center" gap={1} mb={1}>
  <IconButton onClick={() => navigate(-1)}>
    <ArrowBackIcon />
  </IconButton>

  <Typography variant="h5">
    Document Details
  </Typography>
</Box>
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Employee Contract.pdf
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ height: 700, overflow: "hidden" }}>
      <iframe
  src={detailsPDF}
  width="100%"
  height="700px"
  title="Document Preview"
/>

          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6">
              Document Details
            </Typography>

            <Divider sx={{ my: 2 }} />
   <Typography>
              <strong>File Name:</strong> Employee Contract
            </Typography>
            <Typography>
              <strong>Type:</strong> Contract
            </Typography>

            <Typography>
              <strong>Serial No:</strong> DOC-2026-001
            </Typography>

            <Typography>
              <strong>Upload Date:</strong> 22-Jun-2026
            </Typography>
            <Typography>
              <strong>File Size:</strong> 2.4 MB
            </Typography>

     

            <Box mt={3}>
              <Button
                fullWidth
                variant="contained"
              >
                Download
              </Button>
            </Box>

            {/* <Box mt={2}>
              <Button
                fullWidth
                variant="outlined"
              >
                Edit Metadata
              </Button>
            </Box> */}
          </Paper>
        </Grid>
      </Grid>
    </Box>
    </>
  );
};

