import React, { useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
} from "@mui/material";
import { useForm } from "react-hook-form";
import FormInput from "../../../components/FormFields/FormFields";
import PageButton from "../../../components/PageButton/index";
import { t } from "i18next";

interface DialogFormProps {
  open: boolean;
  title: string;
  initialValues?: any;
  onClose: () => void;
  onSubmit: (data: any) => void;
  loadingData:boolean
}

const DialogForm: React.FC<DialogFormProps> = ({
  open,
  title,
  initialValues,
  onClose,
  onSubmit,
  loadingData

}) => {

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors }
  } = useForm({
    defaultValues: initialValues || {
      question_en: "",
      question_ar: "",
      answer_en: "",
      answer_ar: "",
    },
  });


const handleClose = () => {
  reset({
    question_en: "",
    question_ar: "",
    answer_en: "",
    answer_ar: "",
  });
  onClose();
};


useEffect(() => {
  reset(initialValues);
}, [initialValues, reset]);

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
      <DialogTitle>{title}</DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormInput
                name="question_en"
                fullWidth
                label={t("QuestionEnglish")}
                rules={{ required: t("This Field is Required") }}
                control={control}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                fullWidth
                name="question_ar"
                label={t("QuestionArabic")}
                control={control}
                rules={{ required: t("This Field is Required") }}

              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                fullWidth
                multiline
                name="answer_en"
                rows={3}
                control={control}
                label={t("AnswerEnglish")}
                rules={{ required: t("This Field is Required") }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormInput
                name="answer_ar"
                fullWidth
                multiline
                rows={3}
                control={control}
                label={t("AnswerArabic")}
                rules={{ required: t("This Field is Required") }}

              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions>
          <PageButton onClick={handleClose} variant="outlined">
           { t("Cancel")}
          </PageButton>
          <PageButton type="submit" loading={loadingData} variant="contained" color="primary" sx={{marginRight:"10px"}}>
            {t("Save")}
          </PageButton>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DialogForm;

