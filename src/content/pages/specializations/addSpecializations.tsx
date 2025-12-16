import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField
} from "@mui/material";
import { useForm } from "react-hook-form";
import FormInput from "../../../components/FormFields/FormFields";
import PageButton from "../../../components/PageButton/index";
interface SpecializationsFormProps {
  open: boolean;
  title: string;
  initialValues?: any;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const AddSpecializationsForm: React.FC<SpecializationsFormProps> = ({
  open,
  title,
  initialValues,
  onClose,
  onSubmit,
  
}) => {

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors }
  } = useForm({
    defaultValues: initialValues || {
      name_en: "",
      name_ar: "",
      description_en: "",
      description_ar: "",
    },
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
                label="Name (English)"
                rules={{ required: "Name is Required" }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
              name="name_ar"
                fullWidth
                label="Name (Arabic)"
                rules={{ required: "Required" }}
                              control={control}

              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
              name="description_en"
                fullWidth
                multiline
                rows={3}
                label="Description (English)"
                rules={{ required: "Description is Required" }}
                control={control}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
              name="description_ar"
                fullWidth
                multiline
                rows={3}
                label="Description (Arabic)"
                rules={{ required: "Description is Required" }}
                control={control}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <PageButton onClick={onClose} variant="outlined">
            Cancel
          </PageButton>
          <PageButton type="submit" variant="contained" color="primary">
            Save
          </PageButton>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AddSpecializationsForm;

