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
              <TextField
                fullWidth
                label="Name (English)"
                {...register("name_en", { required: "Required" })}
                error={!!errors.name_en}
                helperText={errors.name_en?.message}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Name (Arabic)"
                {...register("name_ar", { required: "Required" })}
                error={!!errors.name_ar}
                helperText={errors.name_ar?.message}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description (English)"
                {...register("description_en", { required: "Required" })}
                error={!!errors.description_en}
                helperText={errors.description_en?.message}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description (Arabic)"
                {...register("description_ar", { required: "Required" })}
                error={!!errors.description_ar}
                helperText={errors.description_ar?.message}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} color="primary">
            Cancel
          </Button>
          <Button type="submit" variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AddSpecializationsForm;

