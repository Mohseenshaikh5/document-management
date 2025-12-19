import { FC } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  TextField,
  MenuItem
} from "@mui/material";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

// ----------- Yup Schema -----------
const schema = Yup.object().shape({
  client_id: Yup.string().required("Client ID is required"),
  lawyer_id: Yup.string().required("Lawyer ID is required"),
  title: Yup.string().required("Title is required"),
  description: Yup.string().required("Description is required"),
  consultation_type: Yup.string().required("Consultation type is required"),
  status: Yup.string().required("Status is required"),
  scheduled_time: Yup.string().required("Scheduled time is required")
});

// ----------- Default Values -----------


interface Props {
  open: boolean;
  initialValues?: any;
  onClose: () => void;
  onSubmitForm: (data: any) => void;
}

const AddConsultationDialog: FC<Props> = ({
  open,
  onClose,
  onSubmitForm,
  initialValues
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues:initialValues={
  client_id: "",
  lawyer_id: "",
  title: "",
  description: "",
  consultation_type: "",
  status: "",
  scheduled_time: ""
}
  });

  const handleSubmitForm = (values: any) => {
    const payload = {
      ...values,
      scheduled_time: new Date(values.scheduled_time).toISOString()
    };

    onSubmitForm(payload);
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Add Consultation</DialogTitle>

      <DialogContent>
        <Grid container spacing={2} mt={1}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Client ID"
              fullWidth
              {...register("client_id")}
              error={!!errors.client_id}
              helperText={errors.client_id?.message}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Lawyer ID"
              fullWidth
              {...register("lawyer_id")}
              error={!!errors.lawyer_id}
              helperText={errors.lawyer_id?.message}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Title"
              fullWidth
              {...register("title")}
              error={!!errors.title}
              helperText={errors.title?.message}
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Description"
              fullWidth
              multiline
              rows={3}
              {...register("description")}
              error={!!errors.description}
              helperText={errors.description?.message}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              label="Consultation Type"
              fullWidth
              {...register("consultation_type")}
              error={!!errors.consultation_type}
              helperText={errors.consultation_type?.message}
            >
              <MenuItem value="Free">Free</MenuItem>
              <MenuItem value="Paid">Paid</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              select
              label="Status"
              fullWidth
              {...register("status")}
              error={!!errors.status}
              helperText={errors.status?.message}
            >
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
              <MenuItem value="Rejected">Rejected</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <TextField
              type="datetime-local"
              label="Scheduled Time"
              InputLabelProps={{ shrink: true }}
              fullWidth
              {...register("scheduled_time")}
              error={!!errors.scheduled_time}
              helperText={errors.scheduled_time?.message}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit(handleSubmitForm)}>
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddConsultationDialog;
