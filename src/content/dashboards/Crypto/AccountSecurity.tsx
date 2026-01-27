// import { useMemo, useState } from 'react';
// import {
//   Card,
//   CardHeader,
//   ListItemText,
//   List,
//   ListItem,
//   Divider,
//   Switch,
//   ListItemAvatar,
//   Avatar,
//   styled,
//   Typography,
//   Box,
//   Stack,
//   Tabs,
//   Tab
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import GavelTwoToneIcon from '@mui/icons-material/GavelTwoTone';
// import TimerTwoToneIcon from '@mui/icons-material/TimerTwoTone';
// import VerifiedUserTwoToneIcon from '@mui/icons-material/VerifiedUserTwoTone';
// import Text from 'src/components/Text'; // Assuming this is your custom text component
// import PageButton from 'src/components/PageButton';
// import AppChip from 'src/components/pageStatusLable/AppChip';
// import { formatDMY, getAvatar, getCaseStatusColor, getStatusColor } from 'src/utils/help';
// import { useTranslation } from 'react-i18next';
// import { useLawyersDeshBoardQuery } from 'src/reduxServer/services/lawyer';
// import Loader from 'src/components/Loader';
// import NoDataFound from 'src/components/NoDataFound';
// import Tables from 'src/components/Tables';
// import PageTypography from 'src/components/PageTypography/PageTypography';


// function CaseApprovals() {
//   // Managing which cases are "Active" via switch state
//   const [activeCases, setActiveCases] = useState(['case_01', 'lawyer_01']);
//   const [activeTab, setActiveTab] = useState(0);
//   const [unassignedTab, setUnassignedTab] = useState(0);

//   const { t } = useTranslation();
//   const { data, isLoading } = useLawyersDeshBoardQuery({});
//   const navigate = useNavigate();

//   const casesData = useMemo(() => {
//     const list = data?.recent?.cases ?? [];

//     return list.map((item: any) => ({
//       id: item.id,
//       title: item.title,
//       description: `${item.description.slice(0, 50)}...` || '-',
//       status: item.status,
//       status_color: getCaseStatusColor(item.status),
//       court_name: item.court_name,
//       client: `${item.client.first_name} ${item.client.last_name}`,
//       lawyer: item.lawyer
//         ? `${item.lawyer.account.first_name} ${item.lawyer.account.last_name}`
//         : '-',
//       created_at: item.created_at
//     }));
//   }, [data,]);

//   const consultations = useMemo(() => {
//     const list = data?.recent?.consultations ?? [];


//     return list?.map((item: any) => ({
//       id: item.id,
//       pic: item.client.pic,
//       gender: item.client.gender,
//       full_name: `${item.client.first_name} ${item.client.last_name}`,
//       title: item.title,
//       consultation_type: item.consultation_type,
//       status: item.status,
//       status_color: getStatusColor(item.status),
//       scheduled_time: formatDMY(item.created_at),
//       client_id: item.client.id,
//     }));
//   }, [data]);

//   const unassignedCasesData = useMemo(() => {
//     const list = data?.counts?.unassigned?.cases?.list ?? [];

//     return list.map((item: any) => ({
//       id: item.id,
//       title: item.title,
//       description: `${item.description.slice(0, 50)}...` || '-',
//       status: item.status,
//       status_color: getCaseStatusColor(item.status),
//       court_name: item.court_name,
//       client: `${item.client.first_name} ${item.client.last_name}`,
//       lawyer: item.lawyer
//         ? `${item.lawyer.account.first_name} ${item.lawyer.account.last_name}`
//         : '-',
//       created_at: item.created_at
//     }));
//   }, [data,]);

//   const unassignedconsultations = useMemo(() => {
//     const list = data?.counts?.unassigned?.consultations?.list ?? [];


//     return list?.map((item: any) => ({
//       id: item.id,
//       pic: item.client.pic,
//       gender: item.client.gender,
//       full_name: `${item.client.first_name} ${item.client.last_name}`,
//       title: item.title,
//       consultation_type: item.consultation_type,
//       status: item.status,
//       status_color: getStatusColor(item.status),
//       scheduled_time: formatDMY(item.created_at),
//       client_id: item.client.id,
//     }));
//   }, [data]);


//   const handleDetails = (row: any) => {
//     navigate(`/Page/cases-details/${row.id}`);
//   };

//   const handleconsultationDetails = (row: any) => {
//     navigate(`/Page/consultations-Details/${row.id}`);
//   }
//   const columns = [
//     {
//       key: 'title',
//       label: t('Case Title'),
//       render: (row: any) => (
//         <span
//           style={{ color: '#1976d2', cursor: 'pointer' }}
//           onClick={unassignedTab === 0 ? () => handleDetails(row) : undefined}
//         >
//           {row.title}
//         </span>
//       )
//     },
//     { key: 'description', label: t('Description') },
//     { key: 'court_name', label: t('Court Name') },

//     {
//       key: 'status',
//       label: t('Status'),
//       render: (row: any) => (
//         <span style={{ color: row.status_color }}>{row.status}</span>
//       ),
//     },

//   ];

//   const conssultationsColumns = [
//     {
//       key: "pic",
//       label: t("User"),
//       render: (row: any) => (
//         <img
//           src={getAvatar(row.pic, row.gender)}
//           alt="avatar"
//           style={{
//             width: 40,
//             height: 40,
//             borderRadius: "50%",
//             objectFit: "cover",
//           }}
//         />
//       ),
//     },
//     {
//       key: "full_name",
//       label: t("Name"),
//       render: (row: any) => (
//         <span
//           onClick={unassignedTab === 1 ? () => handleconsultationDetails(row) : undefined}
//           style={{
//             color: "#1976d2",
//             cursor: "pointer",
//           }}
//         >
//           {row.full_name}
//         </span>
//       ),
//     },
//     { key: "title", label: t("ConsultationTitle") },
//     {
//       key: "status",
//       label: t("Status"),
//       render: (row: any) => (
//         <span style={{ color: row.status_color }}>{row.status}</span>
//       ),
//     },
//     { key: "scheduled_time", label: t("ScheduledTime") },

//   ];

//   return (
//     <>
//       <Card>

//         <Stack
//           direction="row"
//           justifyContent="space-between"
//           alignItems="center"
//           p={2}
//         >
//           <CardHeader
//             title={activeTab === 0 ? " Recent Cases " : "Recent Consultations"}
//           />
//           <Tabs
//             value={activeTab}
//             onChange={(_, v) => setActiveTab(v)}
//             textColor="primary"
//             indicatorColor="primary"
//           >
//             <Tab label="Cases" />
//             <Tab label="Consultations" />
//           </Tabs>
//         </Stack>
//         <Divider />
//         {casesData.length === 0 && consultations.length === 0 ? (
//           <Box p={5} display="flex" justifyContent="center">
//             <NoDataFound />
//           </Box>
//         ) : (
//           <>
//             {activeTab === 0 &&
//               (<Tables
//                 columns={columns}
//                 data={casesData}
//                 isShow={false}
//                 page={0}
//                 limit={0}
//                 total={0}
//                 onPageChange={()=>{}} 
//                 onLimitChange={()=>{}}
//               />)}
//             {activeTab === 1 &&
//               (<Tables
//                 columns={conssultationsColumns}
//                 data={consultations}
//                 isShow={false}
//                 page={0}
//                 limit={0}
//                 total={0}
//               onPageChange={()=>{}} 
//                 onLimitChange={()=>{}}
//               />)}
//           </>
//         )}
//       </Card>

//       <Card sx={{ mt: 4 }}>

//         <Stack
//           direction="row"
//           justifyContent="space-between"
//           alignItems="center"
//           p={2}
//         >
//           <CardHeader
//             title={unassignedTab === 0 ? "Unassigned Cases" : "Unassigned Consultations"}
//           />
//           <Tabs
//             value={unassignedTab}
//             onChange={(_, v) => setUnassignedTab(v)}
//             textColor="primary"
//             indicatorColor="primary"
//           >
//             <Tab label="Cases" />
//             <Tab label="Consultations" />
//           </Tabs>
//         </Stack>
//         <Divider />
//         {unassignedCasesData.length === 0 && unassignedconsultations.length === 0 ? (
//           <Box p={5} display="flex" justifyContent="center">
//             <NoDataFound />
//           </Box>
//         ) : (
//           <>
//             {unassignedTab === 0 &&
//               (<Tables
//                 columns={columns}
//                 data={unassignedCasesData}
//                 isShow={false}
//                 page={0}
//                 limit={0}
//                 total={0}
//              onPageChange={()=>{}} 
//                 onLimitChange={()=>{}}
//               />)}
//             {unassignedTab === 1 &&
//               (<Tables
//                 columns={conssultationsColumns}
//                 data={unassignedconsultations}
//                 isShow={false}
//                 page={0}
//                 limit={0}
//                 total={0}
//                 onPageChange={()=>{}} 
//                 onLimitChange={()=>{}}
//               />)}
//           </>
//         )}
//       </Card>
//     </>
//   );
// }

// export default CaseApprovals;

import { useMemo, useState } from 'react';
import {
  Card,
  CardHeader,
  Divider,
  Box,
  Stack,
  Tabs,
  Tab
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { useLawyersDeshBoardQuery } from 'src/reduxServer/services/lawyer';
import Tables from 'src/components/Tables';
import Loader from 'src/components/Loader';
import NoDataFound from 'src/components/NoDataFound';

import {
  formatDMY,
  getAvatar,
  getCaseStatusColor,
  getStatusColor
} from 'src/utils/help';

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

  const { data, isLoading } = useLawyersDeshBoardQuery({});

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
          onClick={() => navigate(`/Page/cases-details/${row.id}`)}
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
        <span style={{ color: row.status_color }}>{row.status}</span>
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
          onClick={() =>
            navigate(`/Page/consultations-Details/${row.id}`)
          }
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
        <span style={{ color: row.status_color }}>{row.status}</span>
      )
    },
    { key: 'scheduled_time', label: t('ScheduledTime') }
  ];

  /* -------------------- Loading -------------------- */

  // if (isLoading) {
  //   return (
  //     <Box p={5} display="flex" justifyContent="center">
  //       <Loader />
  //     </Box>
  //   );
  // }

  /* -------------------- Render -------------------- */

  return (
    <>
      {/* Recent */}
      <Card>
        <Stack direction="row" justifyContent="space-between" p={2}>
          <CardHeader
            title={activeTab === 0 ? 'Recent Cases' : 'Recent Consultations'}
          />
          <Tabs value={activeTab} onChange={(_, v) => setActiveTab(v)}>
            <Tab label="Cases" />
            <Tab label="Consultations" />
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

      {/* Unassigned */}
      <Card sx={{ mt: 4 }}>
        <Stack direction="row" justifyContent="space-between" p={2}>
          <CardHeader
            title={
              unassignedTab === 0
                ? 'Unassigned Cases'
                : 'Unassigned Consultations'
            }
          />
          <Tabs
            value={unassignedTab}
            onChange={(_, v) => setUnassignedTab(v)}
          >
            <Tab label="Cases" />
            <Tab label="Consultations" />
          </Tabs>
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
              isShow={false} page={0} limit={0} total={0} onPageChange={()=>{}} 
              onLimitChange={()=>{}}          />
        )}
      </Card>
    </>
  );
}

export default CaseApprovals;
