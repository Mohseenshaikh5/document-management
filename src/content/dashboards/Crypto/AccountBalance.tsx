import React from 'react';
import { Card, Grid, Box, Typography, useTheme, styled, Divider, List, ListItem, ListItemText, alpha } from '@mui/material';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import TrendingUp from '@mui/icons-material/TrendingUp';
import { useTranslation } from 'react-i18next';


// Styled component for the success highlight
const AvatarSuccess = styled(Box)(({ theme }) => `
  background-color: ${theme.palette.success.light};
  color: ${theme.palette.success.dark};
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  margin-right: ${theme.spacing(2)};
`);

const LegalCharts = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  // 1. REVENUE ANALYTICS (Smooth Area Chart)
  const revenueOptions: ApexOptions = {
    chart: {
      id: 'revenue-analytics',
      toolbar: { show: false },
      background: 'transparent',
    },
    stroke: { curve: 'smooth', width: 3 },
    colors: [theme.palette.primary.main],
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.5,
        opacityTo: 0.1,
        stops: [0, 90, 100]
      }
    },
    xaxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      labels: { style: { colors: theme.palette.text.secondary } },
      axisBorder: { show: false },
    },
    yaxis: { labels: { show: false } },
    grid: { borderColor: alpha(theme.palette.divider, 0.1) },
    dataLabels: { enabled: false },
    tooltip: { theme: theme.palette.mode }
  };

  // 2. ACTIVE CASE LOAD (Donut Chart)
  const caseOptions: ApexOptions = {
    chart: { background: 'transparent' },
    labels: ['Active', 'Pending', 'Closed'],
    colors: [theme.palette.primary.main, theme.palette.warning.main, theme.palette.success.main],
    plotOptions: {
      pie: {
        donut: {
          size: '75%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Total Cases',
              color: theme.palette.text.primary,
              formatter: () => '184'
            }
          }
        }
      }
    },
    legend: { show: false },
    stroke: { width: 0 },
    dataLabels: { enabled: false },
    theme: { mode: theme.palette.mode }
  };

  return (
    <Box >
      <Grid container spacing={2}>
        
        {/* REVENUE ANALYTICS CARD */}
        <Grid item xs={7} >
          <Card sx={{ height: '100%' }}>
            <Grid container>
              <Grid item xs={12} md={5}>
                <Box p={4}>
                  <Typography variant="h4" fontWeight="bold">{t("Revenue Analytics")}</Typography>
                  <Typography variant="h2" sx={{ my: 2 }}>$54,584</Typography>
                  <Box display="flex" alignItems="center">
                    <AvatarSuccess><TrendingUp /></AvatarSuccess>
                    <Box>
                      <Typography variant="h6" color="success.main">+$3,594</Typography>
                      <Typography variant="caption" color="text.secondary">{t("YTD Trend")}</Typography>
                    </Box>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} md={7} sx={{ position: 'relative' }}>
                <Divider absolute orientation="vertical" sx={{ display: { xs: 'none', md: 'block' } }} />
                <Box p={2}>
                  <Chart options={revenueOptions} series={[{ name: 'Revenue', data: [31, 40, 28, 51, 42, 54] }]} type="area" height={250} />
                </Box>
              </Grid>
            </Grid>
          </Card>
        </Grid>

        {/* ACTIVE CASE LOAD CARD */}
        <Grid item xs={5} >
          <Card sx={{ height: '100%' }}>
            <Box p={4}>
              <Typography variant="h4" fontWeight="bold" mb={3}>{t("Active Case Load")}</Typography>
              <Grid container alignItems="center">
                <Grid item xs={12} sm={7}>
                  <Chart options={caseOptions} series={[45, 15, 20]} type="donut" height={230} />
                </Grid>
                <Grid item xs={12} sm={5}>
                  <List disablePadding>
                    {['Active', 'Pending', 'Closed'].map((status, i) => (
                      <ListItem key={status} disableGutters>
                        <ListItemText 
                          primary={t(status)} 
                          secondary={`${[45, 15, 20][i]} Cases`}
                          primaryTypographyProps={{ variant: 'subtitle1', fontWeight: 'bold' }} 
                        />
                      </ListItem>
                    ))}
                  </List>
                </Grid>
              </Grid>
            </Box>
          </Card>
        </Grid>

      </Grid>
    </Box>
  );
};

export default LegalCharts;