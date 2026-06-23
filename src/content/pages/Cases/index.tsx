// import { useMemo, useState, useEffect } from 'react';
// import {
//   Box,
//   Card,
//   Container,
//   Stack,
//   IconButton,
//   Tooltip,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Button,
//   Grid,
//   Chip
// } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import { useNavigate } from 'react-router-dom';
// import { useForm } from 'react-hook-form';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import PageTitleWrapper from '../../../components/PageTitleWrapper';
// import PageHeader from '../../../components/pageHeader';
// import Tables from '../../../components/Tables';
// import Loader from '../../../components/Loader';
// import Footer from '../../../components/Footer';
// import NoDataFound from '../../../components/NoDataFound';
// import AppChip from '../../../components/pageStatusLable/AppChip';
// import FormInput from '../../../components/FormFields/FormFields';
// import { useGetSpecializationListQuery } from 'src/reduxServer/services/specializations';
// import { PageIcons } from 'src/assets/icons';
// import AddCases from './component/addCases';

// import {
//   useDeleteCaseMutation,
//   useGetCasesListQuery
// } from '../../../reduxServer/services/Cases';

// import { showToast } from '../../../utils/toastfy';
// import FormInputPage from 'src/components/FormFields/PageInput';
// import { getCaseStatusColor, statusColorMap } from 'src/utils/help';
// import CommonDialog from 'src/utils/commenModel';
// import PageButton from '@components/PageButton';

// const status = [
//   { label: 'Draft', value: 'Draft' },
//   { label: 'Ongoing', value: 'Ongoing' },
//   { label: 'Closed', value: 'Closed' },
//   { label: 'Rejected', value: 'Rejected' }



// ]
// const Types = [
//   { label: "Free", value: "Free" },
//   { label: "Paid", value: "Paid" },

// ]


// const Cases = () => {
//   const { t } = useTranslation();
//   const navigate = useNavigate();
//   const [page, setPage] = useState(0);
//   const [limit, setLimit] = useState(10);
//   const [openAddCase, setOpenAddCase] = useState(false);
//   const [selectedCase, setSelectedCase] = useState<any>(null);
//   const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
//   const [deleteCase] = useDeleteCaseMutation();
//   const { data: specializationData } = useGetSpecializationListQuery();
//   const [search, setSearch] = useState('');
//   const [statusValue, setStatusValue] = useState("");
//   const [typeValue, setTypeValue] = useState("");
//   const [specializations, setSpecializations] = useState("")

//   const { control, watch } = useForm({
//     defaultValues: {
//       search: '',
//       status: '',
//       specialization: '',
//       Types: ''
//     }
//   });

//   const filters = watch();

//   const { data, isLoading, isError, refetch } = useGetCasesListQuery({
//     search: filters.search || '',
//     specialization_id: specializations,
//     status: statusValue,
//     case_type: typeValue,
//     page: page + 1,
//     limit: limit
//   });

//   useEffect(() => {
//     setPage(0);
//   }, [filters.search, filters.status]);

//   const handleAddCase = () => {
//     setSelectedCase(null);
//     setOpenAddCase(true);
//   };

//   const handleEdit = (row: any) => {
//     setSelectedCase(row);
//     setOpenAddCase(true);
//   };

//   const handleDeleteClick = (row: any) => {
//     setSelectedCase(row);
//     setOpenDeleteDialog(true);
//   };

//   const confirmDelete = async () => {
//     if (!selectedCase?.id) return;

//     try {
//       await deleteCase(selectedCase.id).unwrap();
//       showToast('success', 'Case deleted successfully');
//       refetch();
//     } catch (error: any) {
//       showToast('error', error?.data?.detail || 'Delete failed');
//     } finally {
//       setOpenDeleteDialog(false);
//       setSelectedCase(null);
//     }
//   };

//   const handleDetails = (row: any) => {
//     navigate(`/Page/cases-details/${row.id}`);
//   };
//   console.log("cases data>>>", data)
//   const totalCount = data?.count || 0;

//   const casesData = useMemo(() => {
//     const list = data?.results ?? [];


//     return list
//       .filter((item: any) => {
//         const searchText = filters.search?.toLowerCase() || '';
//         const statusFilter = filters.status || '';

//         const matchesSearch =
//           !searchText ||
//           item.title?.toLowerCase().includes(searchText) ||
//           item.court_name?.toLowerCase().includes(searchText) ||
//           `${item.client.first_name} ${item.client.last_name}`
//             .toLowerCase()
//             .includes(searchText);

//         const matchesStatus = !statusFilter || item.status === statusFilter;

//         return matchesSearch && matchesStatus;
//       })
//       .map((item: any) => ({
//         id: item.id,
//         title: item.title,
//         description: `${item.description.slice(0, 50)}...` || '-',
//         status: item.status,
//         status_color: getCaseStatusColor(item.status),
//         court_name: item.court_name,
//         client: `${item.client.first_name} ${item.client.last_name}`,
//         lawyer: item.lawyer
//           ? `${item.lawyer.account.first_name} ${item.lawyer.account.last_name}`
//           : '-',
//         created_at: item.created_at
//       }));
//   }, [data, filters]);

//   const paginatedData = useMemo(
//     () => casesData.slice(page * limit, page * limit + limit),
//     [casesData, page, limit]
//   );
//   const specializationOptions = useMemo(() => {
//     return (specializationData?.data ?? []).map((item: any) => ({
//       label: `${item.name_en} (${item.name_ar})`,
//       value: item.id
//     }));
//   }, [specializationData]);

//   const columns = [
//     {
//       key: 'title',
//       label: t('Case Title'),
//       render: (row: any) => (
//         <span
//           onClick={() => handleDetails(row)}
//           style={{ color: '#1976d2', cursor: 'pointer' }}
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
//         <Chip
//           label={t(row.status)}
//           size="small"
//           sx={{
//             bgcolor: statusColorMap[row.status?.toLowerCase()] || "#e5e7eb",
//             color: "#fff",
//             fontWeight: 500,
//           }}
//         />
//       ),
//     },

//     {
//       key: 'actions',
//       label: t('Actions'),
//       render: (row: any) => (
//         <>
//           <Tooltip title={t("Edit")}>
//             <IconButton onClick={() => handleEdit(row)}>
//               <EditIcon />
//             </IconButton>
//           </Tooltip>

//           <Tooltip title={t("Delete")}>
//             <IconButton color="error" onClick={() => handleDeleteClick(row)}>
//               <DeleteIcon />
//             </IconButton>
//           </Tooltip>
//         </>
//       )
//     }
//   ];

//   return (
//     <>
//       {/* <PageTitleWrapper>
//         <PageHeader
//           title={t('Cases')}
//           buttonLabel={t('Add Case')}
//           startIcon={<PageIcons.Add />}
//           onButtonClick={handleAddCase}
//         >
//           <Grid container spacing={2}>
//             <Stack direction="row" spacing={2}>
//               <FormInput
//                 name="search"
//                 control={control}
//                 label={t('Search Cases')}
//                 rules={{}}
//               />

//               <FormInputPage
//                 label="Specialization"
//                 select
//                 value={specializations}
//                 onChange={setSpecializations}
//                 options={specializationOptions}
//               />

//               <FormInputPage
//                 label="Status"
//                 select
//                 value={statusValue}
//                 onChange={setStatusValue}
//                 options={status}
//               />

//               <FormInputPage
//                 label="Types"
//                 select

//                 value={typeValue}
//                 onChange={setTypeValue}
//                 options={Types}
//               />

//               <FormInput
//                 name="specialization"
//                 select
//                 control={control}
//                 label={t('Specialization')}
//                 rules={{}}
//                 options={specializationOptions}
//               />
//               <FormInput
//                 name="Types"
//                 control={control}
//                 label={t('Types')}
//                 rules={{}}
//                 select
//                 options={[
//                   { label: 'Paid', value: 'Paid' },
//                   { label: 'Free', value: 'Free' }
//                 ]}
//               />

//               <FormInput
//                 name="status"
//                 select
//                 control={control}
//                 label={t('Status')}
//                 rules={{}}
//                 options={[
//                   { label: 'Draft', value: 'Draft' },
//                   { label: 'Ongoing', value: 'Ongoing' },
//                   { label: 'Closed', value: 'Closed' },
//                   { label: 'Rejected', value: 'Rejected' }
//                 ]}
//               />
//             </Stack>
//           </Grid>
//         </PageHeader>
//       </PageTitleWrapper> */}

//       <PageTitleWrapper>
//         <Container maxWidth="xl">
//           <Grid container alignItems="center" spacing={2}>

//             {/* LEFT: TITLE */}
//             <Grid item xs={12} md={2}>
//               <PageHeader
//                 title={t('Cases')}
//               />
//             </Grid>

//             {/* RIGHT: FILTERS */}
//             <Grid item xs={12} md={8}>
//               <Stack
//                 direction={{ xs: "column", md: "row" }}
//                 spacing={2}
//                 justifyContent="flex-end"
//               >
//                 <FormInput
//                   name="search"
//                   control={control}
//                   label={t('Search Cases')}
//                   rules={{}}
//                   sx={{ marginLeft: "20px" }}

//                 />

//                 <FormInputPage
//                   label={t("Specialization")}
//                   select
//                   value={specializations}
//                   onChange={setSpecializations}
//                   options={specializationOptions}
//                 />

//                 <FormInputPage
//                   label={t("Status")}
//                   select
//                   value={statusValue}
//                   onChange={setStatusValue}
//                   options={status}
//                 />

//                 <FormInputPage
//                   label={t("Types")}
//                   select

//                   value={typeValue}
//                   onChange={setTypeValue}
//                   options={Types}
//                 />

              


//               </Stack>
//             </Grid>
//             <Grid item xs={12} md={2}>
//               <PageHeader
//                 buttonLabel={t('Add Case')}
//                 startIcon={<PageIcons.Add />}
//                 onButtonClick={handleAddCase} title={''} />
//             </Grid>

//           </Grid>
//         </Container>
//       </PageTitleWrapper>

//       <Container maxWidth="xl">
//         <Card sx={{ minHeight: 500 }}>
//           {isLoading ? (
//             <Loader />
//           ) : casesData.length === 0 ? (
//             <Box p={5} display="flex" justifyContent="center">
//               <NoDataFound />
//             </Box>
//           ) : (
//             <Tables
//               columns={columns}
//               data={casesData}
//               total={totalCount}
//               page={page}
//               limit={limit}
//               onPageChange={(_, newPage) => setPage(newPage)}
//               onLimitChange={(e) => {
//                 setLimit(Number(e.target.value));
//                 setPage(0);
//               }}
//             />
//           )}
//         </Card>
//       </Container>

//       <AddCases
//         open={openAddCase}
//         onCancel={() => {
//           setOpenAddCase(false);
//           setSelectedCase(null);
//         }}
//         UpdateData={selectedCase}
//       />


//       <CommonDialog
//         open={openDeleteDialog}
//         onClose={() => setOpenDeleteDialog(false)}
//         onConfirm={confirmDelete}
//         confirmText={t("Confirm")}
//         title={t("Are you sure you want to delete")}

//         content={selectedCase?.title}
//       />
//     </>
//   );
// };

// export default Cases;


import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  Chip,
  Container,
  Grid,
  Stack,
  TextField
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

import Tables from '../../../components/Tables';
import PageTitleWrapper from '../../../components/PageTitleWrapper';
import PageHeader from '../../../components/pageHeader';
import NoDataFound from '../../../components/NoDataFound';
import FormInputPage from 'src/components/FormFields/PageInput';
import { PageIcons } from 'src/assets/icons';
import Button from '@mui/material/Button';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';

const Case = () => {
  const navigate = useNavigate();

  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);

  const [search, setSearch] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [documentDate, setDocumentDate] = useState('');

  const documentsData = [
    {
      id: 1,
      serialNumber: 'DOC-1001',
      documentName: 'Employee Contract',
      documentType: 'PDF',
      uploadDate: '2026-06-22',
      status: 'Approved'
    },
    {
      id: 2,
      serialNumber: 'DOC-1002',
      documentName: 'Invoice June',
      documentType: 'PDF',
      uploadDate: '2026-06-21',
      status: 'Pending'
    },
    {
      id: 3,
      serialNumber: 'DOC-1003',
      documentName: 'Vendor Agreement',
      documentType: 'DOCX',
      uploadDate: '2026-06-20',
      status: 'Approved'
    },
    {
      id: 4,
      serialNumber: 'DOC-1004',
      documentName: 'Project Report',
      documentType: 'PDF',
      uploadDate: '2026-06-19',
      status: 'Rejected'
    },
    {
      id: 5,
      serialNumber: 'DOC-1005',
      documentName: 'Purchase Order',
      documentType: 'XLSX',
      uploadDate: '2026-06-18',
      status: 'Approved'
    },
    {
      id: 6,
      serialNumber: 'DOC-1006',
      documentName: 'Insurance Policy',
      documentType: 'PDF',
      uploadDate: '2026-06-17',
      status: 'Approved'
    }
  ];

  const filteredDocuments = useMemo(() => {
    return documentsData.filter((doc) => {
      const matchesSearch =
        doc.documentName
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        doc.serialNumber
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesType =
        !documentType ||
        doc.documentType === documentType;

      const matchesDate =
        !documentDate ||
        doc.uploadDate === documentDate;

      return (
        matchesSearch &&
        matchesType &&
        matchesDate
      );
    });
  }, [search, documentType, documentDate]);

  const handleDocumentDetails = (row: any) => {
    // navigate(`/Details/${row.id}`);
    navigate(`/Page/Details`);

  };

  const handleScanDocument = () => {
    alert('Scanner opened successfully');
  };


  const handleDocumentTypeChange = (
  event: SelectChangeEvent<string>
) => {
  setDocumentType(event.target.value);
};

  const columns = [
    {
      key: 'serialNumber',
      label: 'Serial Number'
    },
    {
      key: 'documentName',
      label: 'Document Name',
      render: (row: any) => (
        <span
          style={{
            color: '#1976d2',
            cursor: 'pointer',
            fontWeight: 600
          }}
          onClick={() => handleDocumentDetails(row)}
        >
          {row.documentName}
        </span>
      )
    },
    {
      key: 'documentType',
      label: 'Type'
    },
    {
      key: 'uploadDate',
      label: 'Upload Date'
    },
    // {
    //   key: 'status',
    //   label: 'Status',
    //   render: (row: any) => (
    //     <Chip
    //       label={row.status}
    //       color={
    //         row.status === 'Approved'
    //           ? 'success'
    //           : row.status === 'Pending'
    //           ? 'warning'
    //           : 'error'
    //       }
    //       size="small"
    //     />
    //   )
    // }
  ];

  const filterData = [
                    {
                      label: 'All',
                      value: ''
                    },
                    {
                      label: 'PDF',
                      value: 'PDF'
                    },
                    {
                      label: 'DOCX',
                      value: 'DOCX'
                    },
                    {
                      label: 'XLSX',
                      value: 'XLSX'
                    }
                  ]

  return (
    <>
      <PageTitleWrapper>
        <Container maxWidth="xl">
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={2}>
              <PageHeader title="Documents" />
            </Grid>

            <Grid item xs={12} md={8}>
           <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                justifyContent="flex-end"
              >
                <TextField
                  label="Search Document"
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  size="small"
                  fullWidth
                />

      <FormControl fullWidth  size="small">
        <InputLabel id="demo-simple-select-label">Document Type</InputLabel>
   
 
    <Select
      value={documentType}
   
      onChange={handleDocumentTypeChange}
    >
       {filterData.map((item) => (
    <MenuItem key={item.value} value={item.value}>
      {item.label}
    </MenuItem>
  ))}
    </Select>

  
      </FormControl>
     

                <TextField
                  type="date"
                  value={documentDate}
                  onChange={(e) =>
                    setDocumentDate(e.target.value)
                  }
                  size="small"
                  InputLabelProps={{
                    shrink: true
                  }}
                  fullWidth
                />
              </Stack>
            </Grid>

            <Grid item xs={12} md={2}>
              <Button   variant="contained" onClick={handleScanDocument} >Scan Document</Button>
             
            </Grid>
          </Grid>
        </Container>
      </PageTitleWrapper>

      <Container maxWidth="xl">
        <Card sx={{ minHeight: 500 }}>
          {filteredDocuments.length === 0 ? (
            <Box
              p={5}
              display="flex"
              justifyContent="center"
            >
              <NoDataFound />
            </Box>
          ) : (
            <Tables
              columns={columns}
              data={filteredDocuments}
              total={filteredDocuments.length}
              page={page}
              limit={limit}
              onPageChange={(_, newPage) =>
                setPage(newPage)
              }
              onLimitChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(0);
              }}
            />
          )}
        </Card>
      </Container>
    </>
  );
};

export default Case;