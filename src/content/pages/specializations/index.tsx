import React, { useMemo, useState } from "react";
import { Box, Card, Container } from "@mui/material";
import Accordions from "../../../components/Accordion";
import PageTitleWrapper from "../../../components/PageTitleWrapper";
import PageHeader from "../../../components/pageHeader";
import AddSpecializationsForm from "./addSpecializations";
import {
  useDeleteSpecializationMutation,
  useGetSpecializationListQuery,
  usePostSpecializationMutation,
  useUpdateSpecializationMutation,
} from "../../../reduxServer/services/specializations/index";
import Loader from "../../../components/Loader";
import { showToast } from "../../../utils/toastfy";
import { useTranslation } from "react-i18next";
import CommonDialog from "../../../utils/commenModel";
import { PageIcons } from "../../../assets/icons";
import Paginations from "src/components/Pagination/Pagination";

interface formValues {
  id?: number | string;
  name_en: string;
  description_en: string;
  name_ar: string;
  description_ar: string;

}

const defaultFaqValues: formValues = {
  id: "",
  name_en: "",
  name_ar: "",
  description_en: "",
  description_ar: "",
};

const ITEMS_PER_PAGE = 10;

const Specializations = () => {
  const { t } = useTranslation();

  const [openModel, setOpenModel] = useState(false);
  const [specializationsForm, setSpecializationsForm] = useState<formValues>(defaultFaqValues);

  const [deleteTarget, setDeleteTarget] = useState<any>(null);
  const [openAlert, setOpenAlert] = useState(false);
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1);
  const { data, isLoading, refetch } = useGetSpecializationListQuery();
  const [addSpecializations] = usePostSpecializationMutation();
  const [updateSpecializations] = useUpdateSpecializationMutation();
  const [deleteSpecializations] = useDeleteSpecializationMutation();


  const SpecializationsList =
    data?.data?.flatMap((item: any) => [
      {
        id: item.id,
        title: item.name_en,
        Sub_title: "",
        content: item.description_en,
        Sub_content: "",
        lang: "en",
        full: item,
      },
      {
        id: item.id,
        title: item.name_ar,
        Sub_title: "",
        content: item.description_ar,
        Sub_content: "",
        lang: "ar",
        full: item,
      }
    ]) || [];


  const resetForm = () => setSpecializationsForm(defaultFaqValues);

  // ✅ PAGINATED DATA
  const paginatedSpecializations = useMemo(() => {
    return SpecializationsList.slice(
      (page - 1) * ITEMS_PER_PAGE,
      page * ITEMS_PER_PAGE
    );
  }, [SpecializationsList, page]);

  const handleEdit = (item: any) => {
    const f = item.full;

    setSpecializationsForm({
      id: f.id,
      name_en: f.name_en,
      name_ar: f.name_ar,
      description_en: f.description_en,
      description_ar: f.description_ar,
    });

    setOpenModel(true);
  };
  const handleModalClose = () => {
    resetForm();
    setOpenModel(false);
    setLoading(false)

  };

  const handleOpenModel = () => {
    setSpecializationsForm(defaultFaqValues);
    setOpenModel(true);
  };


  const handleSubmit = async (form: formValues) => {
    try {
      setLoading(true)
      if (specializationsForm.id) {
        const res = await updateSpecializations({
          id: specializationsForm.id,
          data: form,
        }).unwrap();

        showToast("success", res?.message);
      } else {
        const res = await addSpecializations(form).unwrap();
        showToast("success", res.message);
      }

      refetch();
      handleModalClose();
    } catch (err: any) {
      console.error("FAQ Submit Error:", err);
      showToast("error", err?.data?.message || "Something went wrong");
      handleModalClose();
    }
  };
  const handleDeleteClick = (item: any) => {
    console.log("Delete Values>>>>>", item)
    setDeleteTarget({
      id: item.id,
      name_en: item.title,
      name_ar: item.sub_title,
      description_en: item.content,
      description_ar: item.sub_content,
    });
    setOpenAlert(true);
  };

  const confirmDelete = async () => {
    if (!deleteTarget?.id) return;
    setLoading(true)
    try {
      const res = await deleteSpecializations(deleteTarget.id).unwrap();
      showToast("success", res.message);
      refetch();
      setLoading(false)

    } catch (err) {
      console.error(err);
      showToast("error", "Failed to delete Specializations");
      setLoading(false)

    }

    setOpenAlert(false);
    setDeleteTarget(null);
  };

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t("Specialization")}
          buttonLabel={t("addNew")}
          onButtonClick={handleOpenModel}
          startIcon={<PageIcons.Add />}
        />
      </PageTitleWrapper>

      <Box
        sx={{
          height: "calc(100vh - 180px)",
          overflowY: "auto",
          padding: 2,
        }}
      >
        <Container maxWidth="xl">
          {isLoading ? (
            <Loader size={60} />
          ) : (
            <>
              <Card sx={{ minHeight: "500px" }}>
                <Accordions
                  items={paginatedSpecializations}
                  onEdit={handleEdit}
                  onDelete={handleDeleteClick}
                />
              </Card>
              <Paginations
                page={page}
                totalItems={SpecializationsList.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onChange={setPage}
              />
            </>
          )}
        </Container>
      </Box>

      <AddSpecializationsForm
        key={`${openModel}-${specializationsForm.id ?? 'new'}`}
        open={openModel}
        title={specializationsForm.id ? t("editeSpecialization") : t("addNew")}
        onClose={handleModalClose}
        onSubmit={handleSubmit}
        initialValues={specializationsForm}
        loading={loading}
      />

      <CommonDialog
        open={openAlert}
        onClose={() => setOpenAlert(false)}
        title={t("deleteConform")}
        content={deleteTarget?.name_en}
        onConfirm={confirmDelete}
        confirmText={t("Confirm")}
        cancelText={t("Cancel")}
        loading={loading}
      />
    </>
  );
};

export default Specializations;
