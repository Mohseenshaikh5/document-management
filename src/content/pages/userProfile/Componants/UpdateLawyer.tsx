import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Grid,
  CircularProgress
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import FormInput from '../../../../components/FormFields/FormFields';
import MultipleSelector from '../../../../components/FormFields/MultipleSelectInput';
import PageButton from '../../../../components/PageButton';
import { useUpdateLawyerProfileMutation } from '../../../../reduxServer/services/userAccount';
import { showToast } from '../../../../utils/toastfy';
import { useGetSpecializationListQuery } from '../../../../reduxServer/services/specializations';
import { useTranslation } from 'react-i18next';

interface UpdateLawyerDialogProps {
  open: boolean;
  onClose: () => void;
  userData: any;
}

interface LawyerFormValues {
  license_number: string;
  experience_years: number;
  specializations: [];
  bio: string;
}

const UpdateLawyerDialog = ({
  open,
  onClose,
  userData
}: UpdateLawyerDialogProps) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const [UpdateLawyerData] = useUpdateLawyerProfileMutation();
  const { data: specializations } = useGetSpecializationListQuery();

  const { control, handleSubmit, reset } = useForm<LawyerFormValues>({
    defaultValues: {
      license_number: '',
      experience_years: 0,
      specializations: [],
      bio: ''
    }
  });

  const specializationOptions =
    specializations?.data?.map((item) => ({
      value: item?.id,
      label: item?.name_en
    })) || [];

  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      reset({
        license_number: userData?.license_number,
        experience_years: userData?.experience_years,
        specializations: userData?.specializations?.map((item) => item.id),
        bio: userData?.bio
      });
    }, 800);

    return () => clearTimeout(timer);
  }, [open, reset]);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const response = await UpdateLawyerData(data).unwrap();

      showToast(
        'success',
        response?.msg || 'Lawyer profile updated successfully'
      );

      onClose();
      setLoading(false);
    } catch (error: any) {
      console.error('Lawyer Update Error:', error);

      const errorMessage =
        error?.data?.msg || error?.error || 'Lawyer profile update failed';

      showToast('error', errorMessage);
      onClose();
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{t('updateLawyerProfile')}</DialogTitle>

      <DialogContent dividers>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} mt={1}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormInput
                name="License number"
                label={t('License Number')}
                control={control}
                rules={{ required: t('License Number is required') }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="Experience years"
                label={t('Experience (Years)')}
                type="number"
                control={control}
                rules={{ required: t('Experience (Years) is required') }}
              />
            </Grid>

            <Grid item xs={12}>
              <MultipleSelector
                name="Specializations"
                label={t('Specializations')}
                control={control}
                select
                multiple
                options={specializationOptions}
                rules={{
                  required: t('Please select at least one specialization')
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="Bio"
                label={t('Bio')}
                multiline
                rows={4}
                control={control}
                rules={{ required: t('Bio is required') }}
              />
            </Grid>
          </Grid>

          <DialogActions
            sx={{ px: 0, pt: 3, display: 'flex', justifyContent: 'flex-end' }}
          >
            <PageButton onClick={onClose} sx={{ marginInlineEnd: 1 }}>
              {t('Cancel')}
            </PageButton>
            <PageButton type="submit" loading={loading} variant="contained">
              {t('Update')}
            </PageButton>
          </DialogActions>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateLawyerDialog;
