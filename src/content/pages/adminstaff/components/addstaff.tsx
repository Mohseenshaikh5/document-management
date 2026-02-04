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
      <DialogTitle>{updateData ? 'Edit Staff' : 'Add Staff'}</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={2} mt={1}>
            <Grid item xs={6}>
              <FormInput
                name="firstName"
                label="First Name"
                control={control}
                rules={{ required: 'Required' }}
              />
            </Grid>
            <Grid item xs={6}>
              <FormInput
                name="lastName"
                label="Last Name"
                control={control}
                rules={{ required: 'Required' }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="email"
                label="Email"
                control={control}
                rules={{ required: 'Required' }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="mobile"
                label="Mobile"
                control={control}
                rules={{ required: 'Required' }}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="dob"
                label="DOB"
                type="date"
                control={control}
                InputLabelProps={{ shrink: true }}
                rules={{}}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="idType"
                label="ID Type"
                select
                control={control}
                options={[
                  { value: 'Iqama', label: 'Iqama' },
                  { value: 'National ID', label: 'National ID' }
                ]}
                rules={{}}
              />
            </Grid>
            <Grid item xs={12}>
              <FormInput
                name="idNumber"
                label="ID Number"
                control={control}
                rules={{}}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl>
                <FormLabel>Gender</FormLabel>

                <Controller
                  name="gender"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup row {...field}>
                      <FormControlLabel
                        value="Male"
                        control={<Radio />}
                        label="Male"
                      />
                      <FormControlLabel
                        value="Female"
                        control={<Radio />}
                        label="Female"
                      />
                    </RadioGroup>
                  )}
                />
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <DialogActions sx={{ px: 0 }}>
                <PageButton variant="outlined" onClick={onCancel}>
                  Cancel
                </PageButton>
                <PageButton type="submit" variant="contained">
                  Save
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
