import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid
} from '@mui/material';
import { useForm } from 'react-hook-form';
import FormInput from '../../../../components/FormFields/FormFields';
import PageButton from '../../../../components/PageButton';
import { useTranslation } from 'react-i18next';
import {
  useCreateCaseMutation,
  useUpdateCaseMutation
} from '../../../../reduxServer/services/Cases';
import { showToast } from '../../../../utils/toastfy';
import { useGetLawyerListQuery } from '../../../../reduxServer/services/lawyer';
import { useGetConsultationsListQuery } from '../../../../reduxServer/services/consultations';

interface AddCasesProps {
  open: boolean;
  onCancel: () => void;
  UpdateData?: any;
}

interface CaseFormValues {
  client_id?: number;
  lawyer_id?: number;
  title: string;
  description: string;
  court_name: string;
  status: 'Draft' | 'Open' | 'Closed';
}

const defaultValues: CaseFormValues = {
  client_id: undefined,
  lawyer_id: undefined,
  title: '',
  description: '',
  court_name: '',
  status: 'Draft'
};

const AddCases = ({ open, onCancel, UpdateData }: AddCasesProps) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, reset } = useForm<CaseFormValues>({
    defaultValues
  });

  const [createCase, { isLoading: creating }] = useCreateCaseMutation();
  const [updateCase, { isLoading: updating }] = useUpdateCaseMutation();

  const { data: lawyerResponse, isLoading: lawyersLoading } =
    useGetLawyerListQuery();

  const lawyerOptions =
    lawyerResponse?.data?.map((lawyer) => ({
      value: lawyer.id,
      label: `${lawyer.first_name} ${lawyer.last_name}`
    })) ?? [];

  const { data: consultationsResponse, isLoading: clientsLoading } =
    useGetConsultationsListQuery({ search: '', page: 1, limit: 100 });

  const clientOptions =
    consultationsResponse?.results?.consultations?.map((item) => ({
      value: String(item.client.id),
      label: `${item.client.first_name} ${item.client.last_name}`
    })) ?? [];

  useEffect(() => {
    if (!open) return;

    if (UpdateData?.id) {
      reset({
        client_id: UpdateData.client?.id ?? '',
        lawyer_id: UpdateData.lawyer?.id ?? '',
        title: UpdateData.title ?? '',
        description: UpdateData.description ?? '',
        court_name: UpdateData.court_name ?? '',
        status: UpdateData.status ?? 'Draft'
      });
    } else {
      reset(defaultValues);
    }
  }, [open, UpdateData, reset]);

  const onSubmit = async (data: CaseFormValues) => {
    const payload = {
      title: data.title,
      description: data.description,
      court_name: data.court_name,
      status: data.status,
      client_id: Number(data.client_id),
      lawyer: Number(data.lawyer_id)
    };
    try {
      setLoading(true);
      if (UpdateData?.id) {
        await updateCase({
          id: UpdateData.id,
          data: payload
        }).unwrap();
        showToast('success', 'Case updated successfully');
      } else {
        await createCase(payload).unwrap();
        showToast('success', 'Case created successfully');
      }

      reset(defaultValues);
      onCancel();
      setLoading(false);
    } catch (error: any) {
      console.error('Save case error:', error);
      setLoading(false);
      const message =
        error?.data?.detail || error?.data?.message || 'Failed to save case';
      showToast('error', message);
    }
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>
        {UpdateData?.id ? t('Edit case') : t('Add Case')}
      </DialogTitle>

      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2} mt={1}>
            <Grid item xs={12}>
              <FormInput
                name="client_id"
                label={t('Client ID')}
                control={control}
                rules={{ required: t('Client is required') }}
                select
                options={clientOptions}
                loading={clientsLoading}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="lawyer_id"
                label={t('Lawyer ID')}
                control={control}
                rules={{ required: t('Lawyer is required') }}
                select
                options={lawyerOptions}
                disabled={lawyersLoading}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="title"
                label={t('Case Title')}
                control={control}
                rules={{ required: t('Title is required') }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="description"
                label={t('Description')}
                control={control}
                rules={{ required: t('Description is required') }}
                multiline
                rows={4}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="court_name"
                label={t('Court Name')}
                control={control}
                rules={{ required: t('Court name is required') }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="status"
                label={t('Status')}
                select
                control={control}
                rules={{ required: t('Status is required') }}
                options={[
                  { value: 'Draft', label: t('Draft') },
                  { value: 'Ongoing', label: t('Ongoing') },
                  { value: 'Closed', label: t('Closed') },
                  { value: 'Rejected', label: t('Rejected') }
                ]}
              />
            </Grid>

            <Grid item xs={12}>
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
                  onClick={onCancel}
                  sx={{ marginInlineEnd: 1 }}
                >
                  {t('Cancel')}
                </PageButton>

                <PageButton
                  variant="contained"
                  disabled={loading}
                  onClick={handleSubmit(onSubmit)}
                  loading={loading}
                >
                  {loading ? t('Updating...') : t('Update')}
                </PageButton>
              </DialogActions>
            </Grid>
          </Grid>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCases;
