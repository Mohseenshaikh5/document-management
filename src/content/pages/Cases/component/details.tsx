import { FC, useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Chip,
  useTheme,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  Stack
} from '@mui/material';

import EditIcon from '@mui/icons-material/Edit';
import PersonIcon from '@mui/icons-material/Person';
import GavelIcon from '@mui/icons-material/Gavel';
import DescriptionIcon from '@mui/icons-material/Description';
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary';

import { useParams, useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';

import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageHeader from 'src/components/pageHeader';

import { formatDate, getConsultationStatusColor } from '../../../../utils/help';
import Loader from '../../../../components/Loader';
import NoDataFound from '../../../../components/NoDataFound';
import { showToast } from 'src/utils/toastfy';

import {
  useGetCaseDetailsMutation,
  useUpdateCaseMutation
} from '../../../../reduxServer/services/Cases';
import { useGetLawyerListQuery } from 'src/reduxServer/services/lawyer';
import { useGetSpecializationListQuery } from 'src/reduxServer/services/specializations';
import AdminChatDrawer from 'src/content/pages/adminChat/ChatWidget';
import ChatLauncher from 'src/content/pages/adminChat/ChatFloatingButton';
import { useTranslation } from 'react-i18next';

const SectionCard = ({
  title,
  icon,
  onEdit,
  children
}: {
  title: string;
  icon: React.ReactNode;
  onEdit?: () => void;
  children: React.ReactNode;
}) => {
  const theme = useTheme();

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          mb={2}
          pb={1}
          borderBottom={`1px solid ${theme.palette.divider}`}
        >
          <Box display="flex" alignItems="center" gap={1}>
            {icon}
            <Typography variant="h6" fontWeight={700}>
              {title}
            </Typography>
          </Box>

          {onEdit && (
            <IconButton onClick={onEdit} size="small">
              <EditIcon color="primary" />
            </IconButton>
          )}
        </Box>

        {children}
      </CardContent>
    </Card>
  );
};

const DataRow = ({ label, value }: { label: string; value?: any }) => (
  <Box display="flex" mb={1}>
    <Typography fontWeight={600} mr={1}>
      {label}:
    </Typography>
    <Typography color="text.secondary">{value || '-'}</Typography>
  </Box>
);

const defaultValues = {
  title: '',
  description: '',
  status: '',
  court_name: '',
  lawyer_id: '',
  specialization_id: ''
};


// const UpdateCaseDialog: FC<{
//   open: boolean;
//   onClose: () => void;
//   data?: any;
//   mode: 'case' | 'lawyer' | 'specialization';
// }> = ({ open, onClose, data, mode }) => {
//   const { control, handleSubmit, reset } = useForm({ defaultValues });
//   const { data: lawyerList } = useGetLawyerListQuery();
//   const { data: specializationList } = useGetSpecializationListQuery();
//   const [updateCase, { isLoading }] = useUpdateCaseMutation();
//   const { t } = useTranslation();

//   useEffect(() => {
//     if (!open || !data) return;

//     reset({
//       title: data?.title ?? '',
//       description: data?.description ?? '',
//       status: data?.status ?? '',
//       court_name: data?.court_name ?? '',
//       lawyer_id: data?.lawyer?.account?.id ?? '',
//       specialization_id: data?.specialization?.id ?? ''
//     });
//   }, [open, data, reset]);

//   const onSubmit = async (values: any) => {
//     try {
//       let payload: any = { id: data?.id };

//       if (mode === 'case') {
//         payload = {
//           id: data?.id,
//           title: values.title,
//           description: values.description,
//           status: values.status,
//           court_name: values.court_name
//         };
//       }

//       if (mode === 'lawyer') {
//         payload = {
//           id: data?.id,
//           lawyer_id: values.lawyer_id
//         };
//       }

//       if (mode === 'specialization') {
//         payload = {
//           id: data?.id,
//           specialization_id: values.specialization_id
//         };
//       }

//       await updateCase(payload).unwrap();
//       showToast('success', 'Updated successfully');
//       onClose();
//     } catch {
//       showToast('error', 'Failed to update');
//     }
//   };

//   return (
//     <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
//       <DialogTitle>
//         {t('Update')} {mode}
//       </DialogTitle>

//       <DialogContent>
//         <Grid container spacing={2} mt={1}>
//           {mode === 'case' && (
//             <>
//               <Grid item xs={12}>
//                 <Controller
//                   name="title"
//                   control={control}
//                   render={({ field }) => (
//                     <TextField label={t('Title')} fullWidth {...field} />
//                   )}
//                 />
//               </Grid>

//               <Grid item xs={12}>
//                 <Controller
//                   name="court_name"
//                   control={control}
//                   render={({ field }) => (
//                     <TextField label={t('Court Name')} fullWidth {...field} />
//                   )}
//                 />
//               </Grid>

//               <Grid item xs={12}>
//                 <Controller
//                   name="description"
//                   control={control}
//                   render={({ field }) => (
//                     <TextField
//                       multiline
//                       rows={3}
//                       label={t('Description')}
//                       fullWidth
//                       {...field}
//                     />
//                   )}
//                 />
//               </Grid>

//               <Grid item xs={12}>
//                 <Controller
//                   name="status"
//                   control={control}
//                   render={({ field }) => (
//                     <TextField select label={t('Status')} fullWidth {...field}>
//                       <MenuItem value="Draft">Draft</MenuItem>
//                       <MenuItem value="Ongoing">Ongoing</MenuItem>
//                       <MenuItem value="Closed">Closed</MenuItem>
//                       <MenuItem value="Rejected">Rejected</MenuItem>
//                     </TextField>
//                   )}
//                 />
//               </Grid>
//             </>
//           )}

//           {mode === 'lawyer' && (
//             <Grid item xs={12}>
//               <Controller
//                 name="lawyer_id"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField select label={t('Lawyer')} fullWidth {...field}>
//                     {lawyerList?.data?.map((l: any) => (
//                       <MenuItem key={l.id} value={l.id}>
//                         {l.first_name} {l.last_name}
//                       </MenuItem>
//                     ))}
//                   </TextField>
//                 )}
//               />
//             </Grid>
//           )}

//           {mode === 'specialization' && (
//             <Grid item xs={12}>
//               <Controller
//                 name="specialization_id"
//                 control={control}
//                 render={({ field }) => (
//                   <TextField
//                     select
//                     label={t('Specialization')}
//                     fullWidth
//                     {...field}
//                   >
//                     {specializationList?.data?.map((s: any) => (
//                       <MenuItem key={s.id} value={s.id}>
//                         {s.name_en}
//                       </MenuItem>
//                     ))}
//                   </TextField>
//                 )}
//               />
//             </Grid>
//           )}
//         </Grid>
//       </DialogContent>

//       <DialogActions>
//         <Button onClick={onClose}>Cancel</Button>
//         <Button
//           variant="contained"
//           disabled={isLoading}
//           onClick={handleSubmit(onSubmit)}
//         >
//           {t('Update')}
//         </Button>
//       </DialogActions>
//     </Dialog>
//   );
// };

const UpdateCaseDialog: FC<{
  open: boolean;
  onClose: () => void;
  data?: any;
  mode: 'case' | 'lawyer' | 'specialization' | 'status';
}> = ({ open, onClose, data, mode }) => {
  const { control, handleSubmit, reset } = useForm({
    defaultValues
  });

  const { data: lawyerList } = useGetLawyerListQuery();
  const { data: specializationList } = useGetSpecializationListQuery();
  const [updateCase, { isLoading }] = useUpdateCaseMutation();
  const { t } = useTranslation();

  /* 🔑 RESET FORM ON OPEN / MODE CHANGE */
  useEffect(() => {
    if ( !data) return;

    reset({
      title: data.title ?? '',
      description: data.description ?? '',
      status: data.status ?? '',
      court_name: data.court_name ?? '',
      lawyer_id: data?.lawyer?.account?.id ?? '',
      specialization_id: data?.specialization?.id ?? ''
    });
  }, [data, reset]);;

    const showLawyerOnly = mode === 'lawyer';
  const showSpecializationOnly = mode === 'specialization' ;
  const showFullForm = mode !== 'lawyer' && mode !== 'specialization'  && mode !== 'status';
  const ShowStatus = mode === 'status';

  const onSubmit = async (values: any) => {
    try {
      let payload: any = {
         id: data?.id,
         data: values,
       };

      // if (mode === 'case') {
      //   payload = {
      //     id: data?.id,
      //     title: values.title,
      //     description: values.description,
      //     status: values.status,
      //     court_name: values.court_name
      //   };
      // }

      // if (mode === 'lawyer') {
      //   payload = {
      //     id: data?.id,
      //     lawyer_id: values.lawyer_id
      //   };
      // }

      // if (mode === 'specialization') {
      //   payload = {
      //     id: data?.id,
      //     specialization_id: values.specialization_id
      //   };
      // }
      

      await updateCase(payload).unwrap();
      showToast('success', t('Updated successfully'));
      reset(defaultValues);
      onClose();
    } catch {
      showToast('error', t('Failed to update'));
    }
  };

  if (!open) return null; // 🔥 Prevent hidden dialog state issues

    const dialogTitle = showLawyerOnly
    ? t("Update Lawyer")
    : showSpecializationOnly
      ? t("Update Specialization")
      : ShowStatus
        ? t("Update Status")
        : t("Update Case");

  return (
       <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
          <DialogTitle>{dialogTitle}</DialogTitle>
    
          <DialogContent>
            <Grid container spacing={2} mt={1}>
    
              {/* LAWYER ONLY */}
              {showLawyerOnly && (
                <Grid item xs={12}>
                  <Controller
                    name={"lawyer_id"}
                    control={control}
                    render={({ field }) => (
                      <TextField select label={t("Lawyer")} fullWidth {...field}>
                        {lawyerList?.data?.map((lawyer) => (
                          <MenuItem key={lawyer.id} value={lawyer.id}>
                            {lawyer.first_name} {lawyer.last_name}
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </Grid>
              )}
    
              {/* SPECIALIZATION ONLY */}
              {showSpecializationOnly && (
                <Grid item xs={12}>
                  <Controller
                    name={t("specialization_id")}
                    control={control}
                    render={({ field }) => (
                      <TextField select label={t("Specialization")} fullWidth {...field}>
                        {specializationList?.data?.map((item) => (
                          <MenuItem key={item.id} value={item.id}>
                            {item.name_en} ({item.name_ar})
                          </MenuItem>
                        ))}
                      </TextField>
                    )}
                  />
                </Grid>
              )}
              {ShowStatus && (
                       <Grid item xs={12}>
                    <Controller
                      name={"status"}
                      control={control}
                      render={({ field }) => (
                        <TextField select label={t("Status")} fullWidth {...field}>
                          {[
                            "Draft",
                            "Ongoing",
                            "Closed",
                            "Rejected",
                          ].map((status) => (
                            <MenuItem key={status} value={status}>
                              {status}
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    />
                  </Grid>
                )
    }
    
    
              {/* FULL FORM */}
              {showFullForm && (
                <>
                  <Grid item xs={12}>
                    <Controller
                      name={"title"}
                      control={control}
                      render={({ field }) => (
                        <TextField label={t("Title")} fullWidth {...field} />
                      )}
                    />
                  </Grid>
    
                  <Grid item xs={12}>
                    <Controller
                      name={"description"}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          label={t("Description")}
                          fullWidth
                          multiline
                          rows={3}
                          {...field}
                        />
                      )}
                    />
                  </Grid>
                </>
              )}
            </Grid>
          </DialogContent>
    
          <DialogActions>
            <Button onClick={onClose}>{t("Cancel")}</Button>
            <Button
              variant="contained"
              disabled={isLoading}
              onClick={handleSubmit(onSubmit)}
            >
              {isLoading ? t("Updating...") : t("Update")}
            </Button>
          </DialogActions>
        </Dialog>
   
  );
};


const CaseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<'case' | 'lawyer' | 'specialization' | 'status'>(
    'case'
  );
  const [userDrawerOpen, setUserDrawerOpen] = useState(false);

  const [getCaseDetails, { data, isLoading }] = useGetCaseDetailsMutation();

  useEffect(() => {
    if (id) getCaseDetails(id);
  }, [id, getCaseDetails ]);

  const onhandleClose = () => {
    setUserDrawerOpen(false);
  };

  const caseDetails = data?.case;

  if (isLoading) return <Loader />;
  if (!caseDetails) return <NoDataFound />;

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t('Case Details')}
          buttonLabel={t('Documents')}
          startIcon={<DescriptionIcon />}
          onButtonClick={() => navigate(`/Page/cases/${id}/documents`)}
        />
      </PageTitleWrapper>

      <Container maxWidth="xl" sx={{ mt: 5 }}>
        <UpdateCaseDialog
          open={open}
          mode={mode}
          data={caseDetails}
          onClose={() => {
            setOpen(false);
            getCaseDetails(id as string);
          }}
        />

        <Grid container spacing={4}>
          <Grid item xs={12} lg={7}>
            <SectionCard
              title={t('Case Details')}
              icon={<DescriptionIcon color="primary" />}
              onEdit={() => {
                setMode('case');
                setOpen(true);
              }}
            >
              <DataRow label={t('Title')} value={caseDetails.title} />
              <DataRow label={t('Court')} value={caseDetails.court_name} />
            <Grid item xs={12} md={6}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                      <DataRow
                        label={t("Status")}
                        value={
                          <Chip
                            label={caseDetails.status}
                            size="small"
                            sx={{
                              bgcolor: getConsultationStatusColor(caseDetails.status),
                              color: "#fff",
                              fontWeight: 500,
                              textTransform: "capitalize",
                            }}
                          />
                        }
                      />
                        <IconButton
                      size="small"
                      color="primary"
                      onClick={() => {
                        setMode('status');
                        setOpen(true);
                      }}
                    >
                      <EditIcon />
                    </IconButton>
                    </Stack>
                    </Grid>
              <DataRow
                label={t('Created')}
                value={formatDate(caseDetails.created_at)}
              />
              <DataRow
                label={t('Description')}
                value={caseDetails.description}
              />
            </SectionCard>
          </Grid>

          <Grid item xs={12} lg={5}>
            <SectionCard
              title={t('Lawyer Information')}
              icon={<GavelIcon color="primary" />}
              onEdit={() => {
                setMode('lawyer');
                setOpen(true);
              }}
            >
              <DataRow
                label={t('Name')}
                value={`${caseDetails.lawyer?.account?.first_name} ${caseDetails.lawyer?.account?.last_name}`}
              />
              <DataRow
                label={t('License')}
                value={caseDetails.lawyer?.license_number}
              />
              <DataRow
                label={t('Experience')}
                value={`${caseDetails.lawyer?.experience_years} years`}
              />
            </SectionCard>
          </Grid>

          <Grid item xs={12} lg={7}>
            <SectionCard
              title={t('Specialization')}
              icon={<LocalLibraryIcon color="primary" />}
              onEdit={() => {
                setMode('specialization');
                setOpen(true);
              }}
            >
              <DataRow
                label={t('Name')}
                value={caseDetails.specialization?.name_en}
              />
              <DataRow
                label={t('Description')}
                value={caseDetails.specialization?.description_en}
              />
            </SectionCard>
          </Grid>

          <Grid item xs={12} lg={5}>
            <SectionCard
              title={t('Client Information')}
              icon={<PersonIcon color="primary" />}
            >
              <DataRow
                label={t('Name')}
                value={`${caseDetails.client?.first_name} ${caseDetails.client?.last_name}`}
              />
              <DataRow
                label={t('Client ID')}
                value={`#${caseDetails.client?.id}`}
              />
              <DataRow label={t('Gender')} value={caseDetails.client?.gender} />
            </SectionCard>
          </Grid>
        </Grid>
      </Container>

      {!userDrawerOpen && (
        <ChatLauncher onClick={() => setUserDrawerOpen(true)} />
      )}

      <AdminChatDrawer
        open={userDrawerOpen}
        onClose={onhandleClose}
        consultationId={null}
        caseId={Number(caseDetails?.id)}
      />
    </>
  );
};

export default CaseDetails;
