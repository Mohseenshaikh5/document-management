import { useMemo, useState } from 'react';
import {
  Card,
  CardHeader,
  Divider,
  Box,
  Stack,
  Tabs,
  Tab,
  Chip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { useLawyersDeshBoardQuery } from 'src/reduxServer/services/lawyer';
import Tables from 'src/components/Tables';
import Loader from 'src/components/Loader';
import NoDataFound from 'src/components/NoDataFound';

import {
  consultationStatusColorMap,
  formatDMY,
  getAvatar,
  getCaseStatusColor,
  getStatusColor,
  statusColorMap
} from 'src/utils/help';
import FormInputPage from 'src/components/FormFields/PageInput';

/* -------------------- Helpers -------------------- */

const mapCase = (item: any) => ({
  id: item.id,
  title: item.title,
  description: item.description
    ? `${item.description.slice(0, 50)}...`
    : '-',
  status: item.status,
  status_color: getCaseStatusColor(item.status),
  court_name: item.court_name,
  created_at: item.created_at
});

const mapConsultation = (item: any) => ({
  id: item.id,
  pic: item.client.pic,
  gender: item.client.gender,
  full_name: `${item.client.first_name} ${item.client.last_name}`,
  title: item.title,
  consultation_type: item.consultation_type,
  status: item.status,
  status_color: getStatusColor(item.status),
  scheduled_time: formatDMY(item.created_at)
});

/* -------------------- Component -------------------- */

function CaseApprovals() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState(0);
  const [unassignedTab, setUnassignedTab] = useState(0);
  const [selectLimit, setSelectLimit] = useState(5)
  const { data, isLoading } = useLawyersDeshBoardQuery({ limit: selectLimit });

  /* -------------------- Data -------------------- */

  const casesData = useMemo(
    () => (data?.recent?.cases ?? []).map(mapCase),
    [data]
  );

  const consultations = useMemo(
    () => (data?.recent?.consultations ?? []).map(mapConsultation),
    [data]
  );

  const unassignedCases = useMemo(
    () => (data?.counts?.unassigned?.cases?.list ?? []).map(mapCase),
    [data]
  );

  const unassignedConsultations = useMemo(
    () =>
      (data?.counts?.unassigned?.consultations?.list ?? []).map(
        mapConsultation
      ),
    [data]
  );

  /* -------------------- Columns -------------------- */

  const caseColumns = [
    {
      key: 'title',
      label: t('Case Title'),
      render: (row: any) => (
        <span
          style={{ color: '#1976d2', cursor: 'pointer' }}
          onClick={unassignedTab === 0 ? () => navigate(`/Page/cases-details/${row.id}`) : undefined}

        >
          {row.title}
        </span>
      )
    },
    { key: 'description', label: t('Description') },
    { key: 'court_name', label: t('Court Name') },
    {
      key: 'status',
      label: t('Status'),
      render: (row: any) => (
        // <span style={{ color: row.status_color }}>{row.status}</span>
        <Chip
          label={t(row.status)}
          size="small"
          sx={{
            bgcolor: statusColorMap[row.status?.toLowerCase()] || "#e5e7eb",
            color: "#fff",
            fontWeight: 500,
          }}
        />
      )
    }
  ];

  const consultationColumns = [
    {
      key: 'pic',
      label: t('User'),
      render: (row: any) => (
        <img
          src={getAvatar(row.pic, row.gender)}
          alt="avatar"
          width={40}
          height={40}
          style={{ borderRadius: '50%', objectFit: 'cover' }}
        />
      )
    },
    {
      key: 'full_name',
      label: t('Name'),
      render: (row: any) => (
        <span
          style={{ color: '#1976d2', cursor: 'pointer' }}
          onClick={unassignedTab === 1 ? () => navigate(`/Page/consultations-Details/${row.id}`) : undefined}

        >
          {row.full_name}
        </span>
      )
    },
    { key: 'title', label: t('ConsultationTitle') },
    {
      key: 'status',
      label: t('Status'),
      render: (row: any) => (
        <Chip
          label={t(row.status)}
          size="small"
          sx={{
            bgcolor: consultationStatusColorMap[row.status?.toLowerCase()] || "#e5e7eb",
            color: "#fff",
            fontWeight: 500,
          }}
        />
      )
    },
    { key: 'scheduled_time', label: t('ScheduledTime') }
  ];

  const limit = [
    {
      label: "5",
      value: '5'
    },
    {
      label: "10",
      value: '10'
    },
    {
      label: "25",
      value: '25'
    },
    {
      label: "50",
      value: '50'
    }
  ]
  return (
    <>

      {/* Unassigned */}
      <Card sx={{ mb: 4 }}>
  <Stack
  direction="row"
  justifyContent="space-between"
  alignItems="center"
  p={2}
>
  {/* LEFT SIDE - Title */}
  <CardHeader
    title={
      unassignedTab === 0
        ? t("unassigned_cases")
        : t("unassigned_consultations")
    }
  />

  {/* RIGHT SIDE - Limit + Tabs */}
  <Stack direction="row" alignItems="center" spacing={2}>
    <FormInputPage
      select
      value={selectLimit}
      onChange={(value) => setSelectLimit(Number(value))}
      options={limit}
    />

    <Tabs
      value={unassignedTab}
      onChange={(_, v) => setUnassignedTab(v)}
    >
      <Tab label={t("cases")} />
      <Tab label={t("consultations")} />
    </Tabs>
  </Stack>
</Stack>
    
        <Divider />

        {(unassignedCases.length === 0 &&
          unassignedConsultations.length === 0) ? (
          <Box p={5} display="flex" justifyContent="center">
            <NoDataFound />
          </Box>
        ) : (
          <Tables
            columns={unassignedTab === 0 ? caseColumns : consultationColumns}
            data={unassignedTab === 0
              ? unassignedCases
              : unassignedConsultations}
            isShow={false} page={0} limit={0} total={0} onPageChange={() => { }}
            onLimitChange={() => { }} />
        )}
      </Card>

      {/* Recent */}
      <Card>
        <Stack direction="row" justifyContent="space-between" p={2}>
          <CardHeader
            title={activeTab === 0 ? t('Recent Cases') : t('Recent Consultations')}
          />
          <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)}>
            <Tab label={t("Cases")} />
            <Tab label={t("Consultations")} />
          </Tabs>
        </Stack>
        <Divider />

        {(casesData.length === 0 && consultations.length === 0) ? (
          <Box p={5} display="flex" justifyContent="center">
            <NoDataFound />
          </Box>
        ) : (
          <Tables
            columns={activeTab === 0 ? caseColumns : consultationColumns}
            data={activeTab === 0 ? casesData : consultations}
            isShow={false}
            page={0} limit={0} total={0} onPageChange={() => { }}
            onLimitChange={() => { }}
          />
        )}
      </Card>


    </>
  );
}

export default CaseApprovals;
