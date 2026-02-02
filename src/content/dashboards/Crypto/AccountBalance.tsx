import React from 'react';
import { Card, Grid, Box, Typography, useTheme, styled, Divider, List, ListItem, ListItemText, alpha } from '@mui/material';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import TrendingUp from '@mui/icons-material/TrendingUp';
import ChartGraph from 'src/components/ChartGraph';
import { useTranslation } from 'react-i18next';



const LegalCharts = ({caseData, consultationData}) => {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box >
      <Grid container spacing={2}>
        
        {/* REVENUE ANALYTICS CARD */}
        <Grid item xs={7} >
               <ChartGraph
           title={t("Active Case Load")}
           totalLabel={t("Total Cases")}
           items={caseData || []}
         />
        </Grid>

        {/* ACTIVE CASE LOAD CARD */}
        <Grid item xs={5} >
         <ChartGraph
           title={t("Active Consultation Load")}
           totalLabel={t("Total Consultations")}
           items={consultationData || []}
         />
        </Grid>

      </Grid>
    </Box>
  );
};

export default LegalCharts;