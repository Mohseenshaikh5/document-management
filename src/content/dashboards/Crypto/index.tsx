import { Helmet } from 'react-helmet-async';
import PageHeader from './PageHeader';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { Box, Container, Grid } from '@mui/material';
import Footer from 'src/components/Footer';
import AccountBalance from './AccountBalance';
import Wallets from './Wallets';
import AccountSecurity from './AccountSecurity';
import WatchList from './WatchList';
import { useLawyersDeshBoardQuery } from 'src/reduxServer/services/lawyer';
import Loader from 'src/components/Loader';
import NoDataFound from 'src/components/NoDataFound';
import { useTranslation } from 'react-i18next';

function DashboardCrypto() {

const { t } = useTranslation();
    const { data,isLoading } = useLawyersDeshBoardQuery({});
  console.log("admin DashBoard Data>>>>>",data);
    const caseData = data?.counts?.cases || {};
    const consultationData = data?.counts?.consultations || {};
    const overallData = data?.overall || {};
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

    if (isLoading) {
    return (
      <Box p={5} display="flex" justifyContent="center">
        <Loader />
      </Box>
    );
  }
  if(caseData.length===0 && consultationData.length===0 && overallData.length===0){
    return (
      <Box p={5} display="flex" justifyContent="center">
        <NoDataFound/>
      </Box>
    );
  }

  return (
    <>
      <Helmet>
        <title>{t("Dashboard")}</title>
      </Helmet>
      {/* <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper> */}
      <Container maxWidth="xl">
        <Grid
          container
          direction="row"
          justifyContent="center"
          alignItems="stretch"
          spacing={4}
        >
          <Grid item  xs={12}>
            <Wallets data={overallData} />
          </Grid>
          <Grid item xs={12}>
            <AccountBalance caseData={caseStatCards} consultationData={consoltationStatCards} />
          </Grid>

          <Grid item  xs={12}>
            <AccountSecurity />
          </Grid>
        </Grid>
      </Container>
      <Footer />
    </>
  );
}

export default DashboardCrypto;