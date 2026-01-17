import {
  Box,
  Card,
  Grid,
  Avatar,
  Chip,
  Stack,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Container,
  Tabs,
  Tab
} from '@mui/material';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageHeader from 'src/components/pageHeader';

import PageTypography from 'src/components/PageTypography/PageTypography';
import { useState } from 'react';

const statCards = [
  { label: 'Pending Cases', value: 12, color: '#F4B400' },
  { label: 'In Progress', value: 24, color: '#2B6CB0' },
  { label: 'Closed Cases', value: 148, color: '#2F855A' },
  { label: 'Closed Cases', value: 148, color: '#2F855A' }
];

const categories = [
  'Corporate Law',
  'Litigation',
  'Intellectual',
  'Family Law'
];

const rows = [
  { id: 'CR.2023-30', title: 'AI dispute', court: 'Court', status: 'Closed', date: '2023-12-26' },
  { id: 'CR.2033', title: 'T405', court: 'Court', status: 'Closed', date: '2023-10-26' },
  { id: 'CR.2035', title: '2603', court: 'Court', status: 'Closed', date: '2023-09-26' }
];

export const consultationRows = [
  {
    id: "CONS-101",
    title: "Consumer Rights Violation",
    type: "Consumer Protection",
    status: "Scheduled",
    date: "2024-12-15",
  },
  {
    id: "CONS-102",
    title: "Property Dispute Consultation",
    type: "Property Law",
    status: "Completed",
    date: "2024-12-10",
  },
  {
    id: "CONS-103",
    title: "Employment Contract Review",
    type: "Labor Law",
    status: "In Progress",
    date: "2024-12-08",
  },
  {
    id: "CONS-104",
    title: "Divorce Legal Advice",
    type: "Family Law",
    status: "Cancelled",
    date: "2024-12-05",
  },
  {
    id: "CONS-105",
    title: "Company Registration Guidance",
    type: "Corporate Law",
    status: "Completed",
    date: "2024-11-30",
  },
];


const LawyerPageDeshboard = () => {
const [activeTab, setActiveTab] = useState(0);


  return (
    <>
    <PageTitleWrapper>
     <PageHeader
        title="Lawyer Dashboard"
        
      />        
  
</PageTitleWrapper>
      
      <Container maxWidth="xl">
      <Card sx={{ p: 3, borderRadius: 1, mb: 3 }}>
        <Stack direction="row" spacing={3} alignItems="center">
          <Avatar
            src="data:image/jpeg;base64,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"
            sx={{ width: 70, height: 70 }}
          />
          <Box flex={1}>
            <PageTypography fontWeight={700} fontSize={18}>
              Imran khan
            </PageTypography>
            <PageTypography color="text.secondary" fontSize={14}>
              Partner
            </PageTypography>
            <PageTypography color="text.secondary" fontSize={13}>
              Bar ID: AH 22394
            </PageTypography>
          </Box>

        </Stack>
      </Card>

     
      <PageTypography fontWeight={700} mb={2}>
        Performance Analytics
      </PageTypography>

      <Grid container spacing={2}>
        {statCards.map((item, i) => (
          <Grid item xs={12} sm={6} md={2} key={i}>
            <Card
              sx={{
                p: 2,
                textAlign: 'center',
                borderRadius: 1,
                background: 'whitesmoke',
                color: item.color
              }}
            >
              <PageTypography fontSize={22} fontWeight={700}>
                {item.value}
              </PageTypography>
              <PageTypography fontSize={12}>{item.label}</PageTypography>
            </Card>
          </Grid>
        ))}
      </Grid>

      
      <Stack direction="row" spacing={1} mt={2} mb={4} flexWrap="wrap">
        {categories.map((cat, i) => (
          <Chip key={i} label={cat} color="primary" variant="outlined" />
        ))}
      </Stack>

      
      {/* <Card sx={{ p: 3, borderRadius: 1 ,mb:5}}>
        <Stack direction="row" justifyContent="space-between" mb={2}>
          <PageTypography fontWeight={700}>Case History</PageTypography>
          <Chip label="Case History" color="primary" />
        </Stack>

        <Divider />

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Case ID</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Court</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Last Filing Date</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, i) => (
                <TableRow key={i}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.title}</TableCell>
                  <TableCell>{row.court}</TableCell>
                  <TableCell>
                    <Chip label={row.status} color="success" size="small" />
                  </TableCell>
                  <TableCell>{row.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card> */}
      <Card sx={{ p: 3, borderRadius: 1, mb: 5 }}>
  <Stack
    direction="row"
    justifyContent="space-between"
    alignItems="center"
    mb={2}
  >
    <PageTypography fontWeight={700}>
      {activeTab === 0 ? "Case History" : "Consultations"}
    </PageTypography>

    <Tabs
      value={activeTab}
      onChange={(_, v) => setActiveTab(v)}
      textColor="primary"
      indicatorColor="primary"
    >
      <Tab label="Cases" />
      <Tab label="Consultations" />
    </Tabs>
  </Stack>

  <Divider />
  {activeTab === 0 && (
  <TableContainer>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Case ID</TableCell>
          <TableCell>Title</TableCell>
          <TableCell>Court</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Last Filing Date</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {rows.map((row, i) => (
          <TableRow key={i}>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.title}</TableCell>
            <TableCell>{row.court}</TableCell>
            <TableCell>
              <Chip label={row.status} color="success" size="small" />
            </TableCell>
            <TableCell>{row.date}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
)}
{activeTab === 1 && (
  <TableContainer>
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>ID</TableCell>
          <TableCell>Title</TableCell>
          <TableCell>Type</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Date</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {consultationRows.map((row, i) => (
          <TableRow key={i}>
            <TableCell>{row.id}</TableCell>
            <TableCell>{row.title}</TableCell>
            <TableCell>{row.type}</TableCell>
            <TableCell>
              <Chip label={row.status} color="info" size="small" />
            </TableCell>
            <TableCell>{row.date}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
)}
</Card>

      </Container>
    </>
  );
};

export default LawyerPageDeshboard;