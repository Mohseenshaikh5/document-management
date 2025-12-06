import React, { useState } from "react";
import { Box, Card, Container } from "@mui/material";
import Accordions from "../../../components/Accordion";
import PageTitleWrapper from "../../../components/PageTitleWrapper";
import PageHeader from "../../../components/pageHeader";
import DialogForm from "./addFaq";
import {
  useDeleteFaqMutation,
  useGetFaqListQuery,
  usePostFaqMutation,
  useUpdateFaqMutation,
} from "../../../reduxServer/services/faqs";
import Loader from "../../../components/Loader";
import { showToast } from "../../../utils/toastfy";
import { useTranslation } from "react-i18next";
import CommonDialog from "../../../utils/commenModel";

interface FaqFormValues {
  id?: number | string;
  question_en: string;
  question_ar: string;
  answer_en: string;
  answer_ar: string;
}

const defaultFaqValues: FaqFormValues = {
  id:"",
  question_en: "",
  question_ar: "",
  answer_en: "",
  answer_ar: "",
};

const FaqsPage = () => {
  const { t } = useTranslation();

  const [openModel, setOpenModel] = useState(false);
  const [faqForm, setFaqForm] = useState<FaqFormValues>(defaultFaqValues);

  const [deleteTarget, setDeleteTarget] = useState<any>(null);
  const [openAlert, setOpenAlert] = useState(false);

  const { data, isLoading, refetch } = useGetFaqListQuery();
  const [addFaq] = usePostFaqMutation();
  const [updateFaq] = useUpdateFaqMutation();
  const [deleteFaq] = useDeleteFaqMutation();

//   const faqList =
//     data?.data?.map((faq) => ({
//       id: faq.id,
//       title: faq.question_en,
//       Sub_title: faq.question_ar,
//       content: faq.answer_en,
//       Sub_content: faq.answer_ar,
//     })) || []

const faqList =
  data?.data?.flatMap((faq: any) => [
    {
      id: faq.id,
      title: faq.question_en,
      Sub_title: "",
      content: faq.answer_en,
      Sub_content: "",
      lang: "en",
      full: faq,        
    },
    {
      id: faq.id,
      title: faq.question_ar,
      Sub_title: "",
      content: faq.answer_ar,
      Sub_content: "",
      lang: "ar",
      full: faq,        
    }
  ]) || [];


  const resetForm = () => setFaqForm(defaultFaqValues);

const handleEdit = (item: any) => {
  const f = item.full; // ⭐ Get original full FAQ

  setFaqForm({
    id: f.id,
    question_en: f.question_en,
    question_ar: f.question_ar,
    answer_en: f.answer_en,
    answer_ar: f.answer_ar,
  });

  setOpenModel(true);
};
  const handleModalClose = () => {
    resetForm();
    setOpenModel(false);
  };

  const handleSubmit = async (form: FaqFormValues) => {
    try {
      if (faqForm.id) {
        const res = await updateFaq({
          id: faqForm.id,
          data: form,
        }).unwrap();

        showToast("success", res.message);
      } else {
        const res = await addFaq(form).unwrap();
        showToast("success", res.message);
      }

      refetch();
      handleModalClose();
    } catch (err: any) {
      console.error("FAQ Submit Error:", err);
      showToast("error", err?.data?.message || "Something went wrong");
    }
  };

  const handleDeleteClick = (item: any) => {
    setDeleteTarget({
      id: item.id,
      question_en: item.title,
      question_ar: item.sub_title,
      answer_en: item.content,
      answer_ar: item.sub_content,
    });
    setOpenAlert(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget?.id) return;

    try {
      const res = await deleteFaq(deleteTarget.id).unwrap();
      showToast("success", res.message);
      refetch();
    } catch (err) {
      console.error(err);
      showToast("error", "Failed to delete FAQ");
    }

    setOpenAlert(false);
    setDeleteTarget(null);
  };

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t("faq")}
          buttonLabel={t("addFaq")}
          onButtonClick={() => setOpenModel(true)}
        />
      </PageTitleWrapper>

      <Box
        sx={{
          height: "calc(100vh - 180px)",
          overflowY: "auto",
          padding: 2,
        }}
      >
        <Container maxWidth="lg">
          {isLoading ? (
            <Loader size={60} />
          ) : (
            <Card>
              <Accordions
                items={faqList}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
              />
            </Card>
          )}
        </Container>
      </Box>

      <DialogForm
        open={openModel}
        title={faqForm.id ? t("editeFaq") : t("addFaq")}
        onClose={handleModalClose}
        onSubmit={handleSubmit}
        initialValues={faqForm}
      />

      <CommonDialog
        open={openAlert}
        onClose={() => setOpenAlert(false)}
        title="Are you sure you want to delete this FAQ?"
        content={deleteTarget?.question_en}
        onConfirm={confirmDelete}
        confirmText="Confirm"
      />
    </>
  );
};

export default FaqsPage;
