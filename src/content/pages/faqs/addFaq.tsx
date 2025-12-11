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

interface DialogFormProps {
  open: boolean;
  title: string;
  initialValues?: any;
  onClose: () => void;
  onSubmit: (data: any) => void;
}

const DialogForm: React.FC<DialogFormProps> = ({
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
      question_en: "",
      question_ar: "",
      answer_en: "",
      answer_ar: "",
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
                label="Question (English)"
                {...register("question_en", { required: "This Field is Required" })}
                error={!!errors.question_en}
                helperText={errors.question_en?.message}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Question (Arabic)"
                {...register("question_ar", { required: "This Field is Required" })}
                error={!!errors.question_ar}
                helperText={errors.question_ar?.message}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Answer (English)"
                {...register("answer_en", { required: "This Field is Required" })}
                error={!!errors.answer_en}
                helperText={errors.answer_en?.message}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Answer (Arabic)"
                {...register("answer_ar", { required: "This Field isRequired" })}
                error={!!errors.answer_ar}
                helperText={errors.answer_ar?.message}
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

export default DialogForm;

