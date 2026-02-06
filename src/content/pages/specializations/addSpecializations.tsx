import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid
} from '@mui/material';
import { useForm } from 'react-hook-form';
import FormInput from '../../../components/FormFields/FormFields';
import PageButton from '../../../components/PageButton/index';
import { useTranslation } from 'react-i18next';

interface SpecializationsFormProps {
  open: boolean;
  title: string;
  initialValues?: any;
  onClose: () => void;
  onSubmit: (data: any) => void;
  loading: boolean;
}

const AddSpecializationsForm: React.FC<SpecializationsFormProps> = ({
  open,
  title,
  initialValues,
  onClose,
  onSubmit,
  loading = false
}) => {
  const { t } = useTranslation();
  const {
    handleSubmit,
    reset,
    control,
    formState: { errors }
  } = useForm({
    defaultValues: initialValues || {
      name_en: '',
      name_ar: '',
      description_en: '',
      description_ar: ''
    }
  });

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>{title}</DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormInput
                name="name_en"
                fullWidth
                control={control}
                label={t('englishName')}
                rules={{ required: t('Name is Required') }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="name_ar"
                fullWidth
                label={t('arbicName')}
                rules={{ required: t('This Field is Required') }}
                control={control}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="description_en"
                fullWidth
                multiline
                rows={3}
                label={t('descriptionEnglish')}
                rules={{ required: t('Description is Required') }}
                control={control}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="description_ar"
                fullWidth
                multiline
                rows={3}
                label={t('descriptionArbic')}
                rules={{ required: t('Description is Required') }}
                control={control}
              />
            </Grid>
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
            onClick={onClose}
            variant="outlined"
            sx={{ marginInlineEnd: 1 }}
          >
            {t('Cancel')}
          </PageButton>

          <PageButton
            loading={loading}
            type="submit"
            variant="contained"
            color="primary"
          >
            {t('Save')}
          </PageButton>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AddSpecializationsForm;
