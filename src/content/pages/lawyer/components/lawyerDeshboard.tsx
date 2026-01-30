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
import { useLawyersDeshBoardQuery } from 'src/reduxServer/services/lawyer';
import { useParams } from 'react-router-dom';
import { consultationStatusColorMap, formatDMY, getStatusColor } from 'src/utils/help';
import { statusColorMap } from 'src/utils/help';
import { useTranslation } from 'react-i18next';
import Loader from "src/components/Loader";
import NoDataFound from "src/components/NoDataFound";
import StarIcon from "@mui/icons-material/Star";


const categories = [
  'Corporate Law',
  'Litigation',
  'Intellectual',
  'Family Law'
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
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState(0);
  const { id } = useParams();
  const { data } = useLawyersDeshBoardQuery({
    lawyer_id: id,

  });

  const caseData = data?.counts?.cases || {};
  const consultationData = data?.counts?.consultations || {};
  const lawyerData = data?.lawyer || {};
  const casesList = data?.recent?.cases || [];
  const consultationsList = data?.recent?.consultations || [];

  const caseStatCards = [
    {
      label: t("Total"),
      value: caseData?.total ?? 0,
      color: "#000",
    },
    {
      label: t("Draft"),
      value: caseData?.by_status?.draft ?? 0,
      color: "#ed6c02",
    },
    {
      label: t("Ongoing"),
      value: caseData?.by_status?.ongoing ?? 0,
      color: "#1976d2",
    },
    {
      label: t("Closed"),
      value: caseData?.by_status?.closed ?? 0,
      color: "#2e7d32",
    },
    {
      label: t("Rejected"),
      value: caseData?.by_status?.rejected ?? 0,
      color: "#d32f2f",
    },
  ];

  const consoltationStatCards = [
    {
      label: t("Total"),
      value: consultationData?.total ?? 0,
      color: "#000",
    },
    {
      label: t("Pending"),
      value: consultationData?.by_status?.pending ?? 0,
      color: "#ed6c02",
    },
    {
      label: t("In Progress"),
      value: consultationData?.by_status?.in_progress ?? 0,
      color: "#1976d2",
    },
        {
      label: t("Approved"),
      value: consultationData?.by_status?.approved ?? 0,
      color: "#d2c619",
    },
    {
      label: t("Completed"),
      value: consultationData?.by_status?.completed ?? 0,
      color: "#2e7d32",
    },
    {
      label: t("Cancelled"),
      value: consultationData?.by_status?.cancelled ?? 0,
      color: "#d32f2f",
    },
  ];

  console.log("case Data>>>>", caseData);
  console.log("lawyer Deshboard Data>>>>", data);

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t("Lawyer Dashboard")}

        />

      </PageTitleWrapper>
      <Container maxWidth="xl">
        <Card sx={{ p: 3, borderRadius: 1, mb: 3 }}>
          <Stack direction="row" spacing={3} alignItems="center">
            <Avatar
              src={lawyerData?.avatar || undefined}
              sx={{ width: 70, height: 70 }}
            />

            <Box flex={1}>
              <PageTypography fontWeight={700} fontSize={18}>
                {lawyerData?.name || "-"}
              </PageTypography>

              <PageTypography color="text.secondary" fontSize={14}>
                {lawyerData?.email || "-"}
              </PageTypography>

              <PageTypography color="text.secondary" fontSize={13}>
                <b>{t("Experience")}:</b> {lawyerData?.experience_years ?? 0} {t("year")}
              </PageTypography>

              <PageTypography color="text.secondary" fontSize={13}>
                <b>{t("Rating")}:</b> {lawyerData?.rating ?? "N/A"}
              </PageTypography>
            </Box>
          </Stack>
        </Card>



        <PageTypography fontWeight={700} mb={2}>
          {t("Performance Analytics")}
        </PageTypography>

        <Grid container spacing={2}>
          {(activeTab === 0 ? caseStatCards : consoltationStatCards).map((item, i) => (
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
        <Card sx={{ p: 3, borderRadius: 1, mb: 5, marginTop: 3 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <PageTypography fontWeight={700}>
              {activeTab === 0 ? t("Case History") : t("Consultations History")}
            </PageTypography>

            <Tabs
              value={activeTab}
              onChange={(_, v) => setActiveTab(v)}
              textColor="primary"
              indicatorColor="primary"
            >
              <Tab label={t("Cases")} />
              <Tab label={t("Consultations")} />
            </Tabs>
          </Stack>

          <Divider />
          {activeTab === 0 && (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>{t("Case ID")}</TableCell>
                    <TableCell>{t("Title")}</TableCell>
                    <TableCell>{t("Court")}</TableCell>
                    <TableCell>{t("Status")}</TableCell>
                    <TableCell>{t("Last Filing Date")}</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {casesList.map((row, i) => (
                    <TableRow key={i}>
                      <TableCell>{row.id}</TableCell>
                      <TableCell>{row.title}</TableCell>
                      <TableCell>{row.court_name}</TableCell>
                      <TableCell>
                        <Chip
                          label={row.status}
                          color={statusColorMap[row.status] || "default"}
                          size="small"
                        />            </TableCell>
                      <TableCell>{formatDMY(row.created_at)}</TableCell>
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
                    <TableCell>{t("ID")}</TableCell>
                    <TableCell>{t("Title")}</TableCell>
                    <TableCell>{t("Type")}</TableCell>
                    <TableCell>{t("Status")}</TableCell>
                    <TableCell>{t("Date" )}</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {consultationsList.map((row, i) => (
                    <TableRow key={i}>
                      <TableCell>{row.id}</TableCell>
                      <TableCell>{row.title}</TableCell>
                      <TableCell>{row.consultation_type}</TableCell>
                      <TableCell>
                        <Chip
                          label={t(row.status)}
                          size="small"
                          sx={{
                            bgcolor: consultationStatusColorMap[row.status?.toLowerCase()] || "#e5e7eb",
                            color: "#fff",
                            fontWeight: 500,
                          }}
                        />
                      </TableCell>
                      <TableCell>{formatDMY(row.created_at)}</TableCell>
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