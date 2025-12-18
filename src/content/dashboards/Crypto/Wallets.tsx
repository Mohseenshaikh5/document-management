import {
  Button,
  Card,
  Grid,
  Box,
  CardContent,
  Typography,
  Avatar,
  alpha,
  styled
} from '@mui/material';
import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
import PeopleTwoToneIcon from '@mui/icons-material/PeopleTwoTone';
import GavelTwoToneIcon from '@mui/icons-material/GavelTwoTone';
import WorkTwoToneIcon from '@mui/icons-material/WorkTwoTone';
import AssignmentIndTwoToneIcon from '@mui/icons-material/AssignmentIndTwoTone';

// Keeping your original styled components
const AvatarWrapper = styled(Avatar)(
  ({ theme }) => `
    margin: ${theme.spacing(2, 0, 1, -0.5)};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: ${theme.spacing(1)};
    padding: ${theme.spacing(0.5)};
    border-radius: 60px;
    height: ${theme.spacing(5.5)};
    width: ${theme.spacing(5.5)};
    font-size: ${theme.typography.pxToRem(50)};
    background: ${
      theme.palette.mode === 'dark'
        ? theme.colors.alpha.trueWhite[30]
        : alpha(theme.colors.alpha.black[100], 0.07)
    };
  
    .MuiSvgIcon-root {
      width: ${theme.spacing(3)};
      height: ${theme.spacing(3)};
    }
`
);


function LegalStats() {
  const stats = [
    {
      title: 'Total Users',
      value: '2,543',
      subValue: '+12% from last month',
      icon: <PeopleTwoToneIcon color="primary" />,
      label: 'Clients'
    },
    {
      title: 'Total Lawyers',
      value: '840',
      subValue: '45 currently online',
      icon: <GavelTwoToneIcon color="warning" />,
      label: 'Professionals'
    },
    {
      title: 'Total Cases',
      value: '1,240',
      subValue: 'Lifetime cases',
      icon: <WorkTwoToneIcon color="success" />,
      label: 'Legal Matters'
    },
    {
      title: 'Consultations',
      value: '156',
      subValue: '88 scheduled today',
      icon: <AssignmentIndTwoToneIcon color="info" />,
      label: 'Appointments'
    }
  ];

  return (
    <>
      {/* <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        sx={{ pb: 3 }}
      >
        <Typography variant="h3">Platform Overview</Typography>
        <Button
          size="small"
          variant="outlined"
          startIcon={<AddTwoToneIcon fontSize="small" />}
        >
          Generate Report
        </Button>
      </Box> */}

      <Grid container spacing={3} mt={1}>
        {stats.map((stat, index) => (
          <Grid key={index} xs={12} sm={6} md={3} item>
            <Card sx={{ px: 1 }}>
              <CardContent>
                <AvatarWrapper>
                  {stat.icon}
                </AvatarWrapper>
                <Typography variant="h5" noWrap>
                  {stat.title}
                </Typography>
                <Typography variant="subtitle1" noWrap>
                  {stat.label}
                </Typography>
                <Box sx={{ pt: 3 }}>
                  <Typography variant="h3" gutterBottom noWrap>
                    {stat.value}
                  </Typography>
                  <Typography variant="subtitle2" noWrap color="text.secondary">
                    {stat.subValue}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {/* Keeping your Action Card for adding new cases/users */}
        {/* <Grid xs={12} sm={6} md={3} item>
          <Tooltip arrow title="Click to create a new case file">
            <CardAddAction>
              <CardActionArea sx={{ px: 1 }}>
                <CardContent>
                  <AvatarAddWrapper>
                    <AddTwoToneIcon fontSize="large" />
                  </AvatarAddWrapper>
                </CardContent>
              </CardActionArea>
            </CardAddAction>
          </Tooltip>
        </Grid> */}
      </Grid>
    </>
  );
}

export default LegalStats;