import { FC, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  TextField,
  MenuItem
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useGetLawyerListQuery } from 'src/reduxServer/services/lawyer';
import { useUpdateConsultationsMutation } from 'src/reduxServer/services/consultations';
import { useGetSpecializationListQuery } from 'src/reduxServer/services/specializations';
import { showToast } from 'src/utils/toastfy';
import PageButton from 'src/components/PageButton';

interface Props {
  open: boolean;
  onClose: () => void;
  isLawyer?: boolean;
  isSpecialization?: boolean;
  data?: any;
  isStatus?: boolean;
}

const defaultValues = {
  lawyer_id: '',
  specialization_id: '',
  title: '',
  description: '',
  status: ''
};

const AddConsultationDialog: FC<Props> = ({
  open,
  onClose,
  isLawyer = false,
  isSpecialization = false,
  data,
  isStatus = false
}) => {
  const { t } = useTranslation();
  const { handleSubmit, reset, control } = useForm({ defaultValues });
  const { data: lawyerList } = useGetLawyerListQuery();
  const { data: specializationList } = useGetSpecializationListQuery();
  const [updateConsultation, { isLoading }] = useUpdateConsultationsMutation();

  // Prefill form
  useEffect(() => {
    if (!data) return;

    reset({
      lawyer_id: data?.lawyer?.account?.id ?? '',
      specialization_id: data?.specialization?.id ?? '',
      title: data?.title ?? '',
      description: data?.description ?? '',
      status: data?.status ?? ''
    });
  }, [data, reset]);

  const onSubmit = async (values: any) => {
    try {
      await updateConsultation({
        id: data?.id,
        data: values
      }).unwrap();

      const updateMsg = t('Updated_SucessFully');

      showToast('success', updateMsg);
      reset();
      onClose();
    } catch (error) {
      console.error('Update failed:', error);
    }
  };

  /** =========================
   * UI LOGIC FLAGS
   ========================== */
  const showLawyerOnly = isLawyer;
  const showSpecializationOnly = isSpecialization;
  const showFullForm = !isLawyer && !isSpecialization && !isStatus;
  const ShowStatus = isStatus;

  const dialogTitle = isLawyer
    ? t('Update Lawyer')
    : isSpecialization
    ? t('Update Specialization')
    : isStatus
    ? t('Update Status')
    : t('Update Consultation');

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{dialogTitle}</DialogTitle>

      <DialogContent>
        <Grid container spacing={2} mt={1}>
          {/* LAWYER ONLY */}
          {showLawyerOnly && (
            <Grid item xs={12}>
              <Controller
                name={'lawyer_id'}
                control={control}
                render={({ field }) => (
                  <TextField select label={t('Lawyer')} fullWidth {...field}>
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
                name={'specialization_id'}
                control={control}
                render={({ field }) => (
                  <TextField
                    select
                    label={t('Specialization')}
                    fullWidth
                    {...field}
                  >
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
                name={'status'}
                control={control}
                render={({ field }) => (
                  <TextField select label={t('Status')} fullWidth {...field}>
                    {[
                      'Approved',
                      'Pending',
                      'Completed',
                      'In Progress',
                      'Cancelled'
                    ].map((status) => (
                      <MenuItem key={status} value={status}>
                        {status}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>
          )}

          {/* FULL FORM */}
          {showFullForm && (
            <>
              <Grid item xs={12}>
                <Controller
                  name={'title'}
                  control={control}
                  render={({ field }) => (
                    <TextField label={t('Title')} fullWidth {...field} />
                  )}
                />
              </Grid>

              <Grid item xs={12}>
                <Controller
                  name={'description'}
                  control={control}
                  render={({ field }) => (
                    <TextField
                      label={t('Description')}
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

      <DialogActions
        sx={{
          px: 0,
          pt: 3,
          display: 'flex',
          justifyContent: 'flex-end'
        }}
      >
        <PageButton
          variant="outlined"
          onClick={onClose}
          sx={{ marginInlineEnd: 1 }}
        >
          {t('Cancel')}
        </PageButton>

        <PageButton
          variant="contained"
          disabled={isLoading}
          onClick={handleSubmit(onSubmit)}
          loading={isLoading}
        >
          {isLoading ? t('Updating...') : t('Update')}
        </PageButton>
      </DialogActions>
    </Dialog>
  );
};

export default AddConsultationDialog;
