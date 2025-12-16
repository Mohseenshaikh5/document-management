import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Grid,
  CircularProgress
} from "@mui/material";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import FormInput from "../../../../components/FormFields/FormFields";
import MultipleSelector from "../../../../components/FormFields/MultipleSelectInput";
import PageButton from "../../../../components/PageButton";
import { useUpdateLawyerProfileMutation } from "../../../../reduxServer/services/userAccount";
import { showToast } from "../../../../utils/toastfy";
import { useGetSpecializationListQuery } from "../../../../reduxServer/services/specializations";

interface UpdateLawyerDialogProps {
  open: boolean;
  onClose: () => void;
  userData: any

}

interface LawyerFormValues {
  license_number: string;
  experience_years: number;
  specializations: [];
  bio: string;
}

const UpdateLawyerDialog = ({ open, onClose, userData }: UpdateLawyerDialogProps) => {
  const [loading, setLoading] = useState(true);

  const [UpdateLawyerData] = useUpdateLawyerProfileMutation()
  const {data:specializations}= useGetSpecializationListQuery()

  const {
    control,
    handleSubmit,
    reset
  } = useForm<LawyerFormValues>({
    defaultValues: {
      license_number: "",
      experience_years: 0,
      specializations: [],
      bio: ""
    }
  });

  console.log("lawyer Data>>>", userData)

  const specializationOptions =
    specializations?.data?.map((item) => ({
      value: item?.id,
      label: item?.name_en
    })) || [];

  // 🔄 Load data when dialog opens
  useEffect(() => {
    if (!open) return;

    setLoading(true);

    const timer = setTimeout(() => {
      reset({
        license_number: userData?.license_number,
        experience_years: userData?.experience_years,
        specializations: userData.specializations.map(item => item.id),
        bio: userData?.bio
      });

      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [open, reset]);

  const onSubmit = async (data: any) => {
    console.log("Updated Lawyer Data:", data);
    try {
      const res = await UpdateLawyerData(data)
      console.log("lawyer Error>>>>", res)
      if (res?.data?.code === 200) {
        showToast("success", res.data.msg || "lawyer Profile Updated")
      } else {
        showToast("error", res.data.msg || "lawyer Profile Not Update")
      }

    } catch (err) {
      showToast("error", err || "lawyer Profile error")

      console.error("lawyer Data Updare Error", err)
    }

    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Update Lawyer Profile</DialogTitle>

      <DialogContent dividers>
        {loading ? (
          <Box
            height={250}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <CircularProgress />
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSubmit(onSubmit)} mt={1}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <FormInput
                  name="license_number"
                  label="License Number"
                  control={control}
                  rules={{ required: "License Number is required" }}
                />
              </Grid>

              <Grid item xs={12}>
                <FormInput
                  name="experience_years"
                  label="Experience (Years)"
                  type="number"
                  control={control}
                  rules={{ required: "Experience (Years) is required" }}
                />
              </Grid>

              <Grid item xs={12}>
                <MultipleSelector
                  name="specializations"
                  label="Specializations"
                  control={control}
                  select
                  multiple
                  options={specializationOptions}
                  rules={{ required: "Please select at least one specialization" }}
                />
              </Grid>

              <Grid item xs={12}>
                <FormInput
                  name="bio"
                  label="Bio"
                  multiline
                  rows={4}
                  control={control}
                  rules={{ required: "Bio is required" }}

                />
              </Grid>
            </Grid>

            <DialogActions sx={{ px: 0, pt: 3 }}>
              <PageButton onClick={onClose}>Cancel</PageButton>
              <PageButton type="submit" variant="contained" >
                Update
              </PageButton>
            </DialogActions>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default UpdateLawyerDialog;
