import React from 'react';
import { Card, Grid, Box, Typography, useTheme, styled, Divider, List, ListItem, ListItemText, alpha } from '@mui/material';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import TrendingUp from '@mui/icons-material/TrendingUp';
import ChartGraph from 'src/components/ChartGraph';



const LegalCharts = ({caseData, consultationData}) => {

  return (
    <Box >
      <Grid container spacing={2}>
        
        {/* REVENUE ANALYTICS CARD */}
        <Grid item xs={7} >
               <ChartGraph
           title="Active Case Load"
           totalLabel={"Total Cases"}
           items={caseData || []}
         />
        </Grid>

        {/* ACTIVE CASE LOAD CARD */}
        <Grid item xs={5} >
         <ChartGraph
           title="Active Consultation Load"
           totalLabel={"Total Consultations"}
           items={consultationData || []}
         />
        </Grid>

      </Grid>
    </Box>
  );
};

export default LegalCharts;