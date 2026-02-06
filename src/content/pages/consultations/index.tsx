import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Card,
  Chip,
  Container,
  Grid,
  IconButton,
  Stack,
  TextField,
  Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import Tables from "../../../components/Tables";
import PageTitleWrapper from "../../../components/PageTitleWrapper";
import PageHeader from "../../../components/pageHeader";
import Loader from "../../../components/Loader";
import NoDataFound from "../../../components/NoDataFound";
import CommonDialog from "../../../utils/commenModel";
import {
  useGetConsultationsListQuery,
  useDeleteConsultationsMutation,
} from "../../../reduxServer/services/consultations";
import { useGetSpecializationListQuery } from "../../../reduxServer/services/specializations";

import { formatDMY, getStatusColor, getAvatar, consultationStatusColorMap } from "../../../utils/help";
import { showToast } from "../../../utils/toastfy";
import { useDebounce } from "src/utils/debounce";
import { useTranslation } from "react-i18next";

import FormInputPage from "src/components/FormFields/PageInput"

const status = [
  { label: "Completed", value: "Completed" },
  { label: "Pending", value: "Pending" },
  { label: "Approved", value: "Approved" },
  { label: "In Progress", value: "In Progress" },
  { label: "Cancelled", value: "Cancelled" },



]
const Types = [
  { label: "Free", value: "Free" },
  { label: "Paid", value: "Paid" },

]


const Consultations = () => {
  const navigate = useNavigate();
  const { t } = useTranslation()
  // Pagination
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);

  // Dialog State
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [search, setSearch] = useState('')
  const [statusValue, setStatusValue] = useState("");
  const [typeValue, setTypeValue] = useState("");
  const [specializations, setSpecializations] = useState("")
  const [loading, setLoading] = useState(false)

  const debouncedSearch = useDebounce(search, 500);
  // API
  const { data, isLoading, refetch } = useGetConsultationsListQuery({
    search: debouncedSearch,
    specialization_id: specializations,
    status: statusValue,
    consultation_type: typeValue,
    page: page + 1,
    limit: limit,
  });
  const [deleteConsultation] = useDeleteConsultationsMutation();
  const { data: Specialization } = useGetSpecializationListQuery()

  /* -------------------- FORMAT DATA -------------------- */

  useEffect(() => {
    refetch();
  }, []);

  const totalCount = data?.count || 0;

  const consultationsData = useMemo(() => {
    if (!data?.results?.consultations) return [];

    return data?.results?.consultations?.map((item: any) => ({
      id: item.id,
      pic: item.client.pic,
      gender: item.client.gender,
      full_name: `${item.client.first_name} ${item.client.last_name}`,
      title: item.title,
      consultation_type: item.consultation_type,
      status: item.status,
      status_color: getStatusColor(item.status),
      scheduled_time: formatDMY(item.scheduled_time),
      client_id: item.client.id,
    }));
  }, [data]);

  const SpecializationList = useMemo(() => {
    if (!Specialization?.data) return [];

    return Specialization?.data?.map((item: any) => ({
      label: `${item?.name_en} (${item?.name_ar})`, value: item?.id
    }));
  }, [Specialization]);



  /* -------------------- HANDLERS -------------------- */
  const handleEdit = (row: any) => {
    navigate(`/Page/consultations-Details/${row.id}`);
  };

  const handleDeleteClick = (row: any) => {
    setSelectedRow(row);
    setOpenDelete(true);
  };

  const confirmDelete = async () => {
    setLoading(true)
    try {
      await deleteConsultation(selectedRow.id).unwrap();
      showToast("success", "Consultation deleted successfully");
      setLoading(false)

    } catch (error: any) {
      showToast("error", error?.data?.msg || "Delete failed");
      setLoading(false)

    } finally {
      setOpenDelete(false);
    }
  };

  /* -------------------- TABLE COLUMNS -------------------- */

  const columns = [
    {
      key: "pic",
      label: t("User"),
      render: (row: any) => (
        <img
          src={getAvatar(row.pic, row.gender)}
          alt="avatar"
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
      ),
    },
    {
      key: "full_name",
      label: t("Name"),
      render: (row: any) => (
        <span
          onClick={() => handleEdit(row)}
          style={{
            color: "#1976d2",
            cursor: "pointer",
          }}
        >
          {row.full_name}
        </span>
      ),
    },
    { key: "title", label: t("ConsultationTitle") },
    {
      key: "status",
      label: t("Status"),
      render: (row: any) => (
        <Chip
          label={t(row.status)}
          size="small"
          sx={{
            bgcolor: consultationStatusColorMap[row.status?.toLowerCase()] || "#e5e7eb",
            color: "#fff",
            fontWeight: 500,
          }}
        />
      ),
    },
    { key: "scheduled_time", label: t("ScheduledTime") },
    {
      key: "action",
      label: t("Actions"),
      render: (row: any) => (

        <>

          <Tooltip title={t("Delete")}>
            <IconButton
              color="error"
              onClick={() => handleDeleteClick(row)}
            >
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </>

      )
    }
  ];

  /* -------------------- RENDER -------------------- */
  return (
    <>
      <PageTitleWrapper>
        <Container maxWidth="xl">
          <Grid container alignItems="center" spacing={2}>

            {/* LEFT: TITLE */}
            <Grid item xs={12} md={4}>
              <PageHeader title={t("consultations")} />
            </Grid>

            {/* RIGHT: FILTERS */}
            <Grid item xs={12} md={8}>
              <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={2}
                justifyContent="flex-end"
              >
                <TextField
                  name="search_by"
                  label={t("SearchConsultations")}
                  type="search"
                  variant="outlined"
                  fullWidth
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  sx={{ marginLeft: "20px" }}
                />

                <FormInputPage
                  label={t("Specialization")}
                  select
                  value={specializations}
                  onChange={setSpecializations}
                  options={SpecializationList}
                />

                <FormInputPage
                  label={t("Status")}
                  select
                  value={statusValue}
                  onChange={setStatusValue}
                  options={status}
                />

                <FormInputPage
                  label={t("Types")}
                  select
                  value={typeValue}
                  onChange={setTypeValue}
                  options={Types}
                />
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </PageTitleWrapper>


      <Container maxWidth="xl">
        <Card sx={{ minHeight: 500 }}>
          {isLoading ? (
            <Loader />
          ) : consultationsData.length === 0 ? (
            <Box display="flex" justifyContent="center" p={5}>
              <NoDataFound />
            </Box>
          ) : (
            <Tables
              columns={columns}
              data={consultationsData}
              total={totalCount}
              page={page}
              limit={limit}
              onPageChange={(_, newPage) => setPage(newPage)}
              onLimitChange={(e) => {
                setLimit(Number(e.target.value));
                setPage(0);
              }}
            />
          )}
        </Card>

      </Container>

      {/* Delete Confirmation */}
      <CommonDialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        title={t("deleteConform")}
        content={selectedRow?.title}
        onConfirm={confirmDelete}
        confirmText={t("Confirm")}
        cancelText={t("Cancel")}
        loading={loading}
      />
    </>
  );
};

export default Consultations;