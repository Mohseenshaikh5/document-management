import { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  MenuItem,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio
} from '@mui/material';
import { useForm } from 'react-hook-form';
import FormInput from '../../../../components/FormFields/FormFields';
import PageButton from '../../../../components/PageButton';
import { Rule } from '@mui/icons-material';
import { Controller } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

export interface StaffFormValues {
  id?: number;
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  dob: string;
  gender: string;
  idType: string;
  idNumber: string;
  status: string;
}

interface Props {
  open: boolean;
  onCancel: () => void;
  onSave: (data: StaffFormValues) => void;
  updateData?: StaffFormValues | null;
}

const defaultValues: StaffFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  dob: '',
  gender: '',
  idType: '',
  idNumber: '',
  status: 'Active'
};

const AddStaff = ({ open, onCancel, onSave, updateData }: Props) => {
  const { control, handleSubmit, reset } = useForm<StaffFormValues>({
    defaultValues
  });
  const { t } = useTranslation();   

  useEffect(() => {
    if (!open) return;
    if (updateData) reset(updateData);
    else reset(defaultValues);
  }, [open, updateData, reset]);

  const onSubmit = (data: StaffFormValues) => {
    onSave(data);
    reset(defaultValues);
    onCancel();
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle>{updateData ? t('Edit Staff') : t('Add Staff')}</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2} mt={1}>
            <Grid item xs={6}>
              <FormInput
                name="firstName"
                label={t("First Name")}
                control={control}
                rules={{ required: t('This Field is Required') }}
              />
            </Grid>
            <Grid item xs={6}>
              <FormInput
                name="lastName"
                label={t("Last Name")}
                control={control}
                rules={{ required:  t('This Field is Required') }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="email"
                label={t("Email")}
                control={control}
                rules={{ required:  t('This Field is Required') }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="mobile"
                label={t("Mobile")}
                control={control}
                rules={{ required:  t('This Field is Required') }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="dob"
                label={t("dob")}
                type="date"
                control={control}
                InputLabelProps={{ shrink: true }}
                rules={{ required:  t('This Field is Required') }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="idType"
                label={t("ID Type")}
                select
                control={control}
                options={[
                  { value: 'Iqama', label: t('Iqama') },
                  { value: 'National ID', label: t('National ID') }
                ]}
                rules={{ required: t('This Field is Required') }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="idNumber"
                label={t("ID Number")}
                control={control}
                rules={{required:  t('This Field is Required')}}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl>
                <FormLabel>{t("Gender")}</FormLabel>

                <Controller
                  name="gender"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup row {...field}>
                      <FormControlLabel
                        value="Male"
                        control={<Radio />}
                        label={t("Male")}
                      />
                      <FormControlLabel
                        value="Female"
                        control={<Radio />}
                        label={t("Female")}
                      />
                    </RadioGroup>
                  )}
                  rules={{ required: t('This Field is Required') }}
                />
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <DialogActions sx={{ px: 0 }}>
                <PageButton variant="outlined" onClick={onCancel}>
                  {t("Cancel")}
                </PageButton>
                <PageButton type="submit" variant="contained">
                  {t("Save")  }
                </PageButton>
              </DialogActions>
            </Grid>
          </Grid>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddStaff;
