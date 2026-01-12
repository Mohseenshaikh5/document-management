import { useMemo, useState } from "react";
import {
  Box,
  Card,
  Container,
  IconButton,
  TextField,
  Tooltip,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import Tables from "../../../components/Tables";
import PageTitleWrapper from "../../../components/PageTitleWrapper";
import PageHeader from "../../../components/pageHeader";
import Loader from "../../../components/Loader";
import Footer from "../../../components/Footer";
import NoDataFound from "../../../components/NoDataFpound";
import CommonDialog from "../../../utils/commenModel";
import {
  useGetConsultationsListQuery,
  useDeleteConsultationsMutation,
} from "../../../reduxServer/services/consultations";

import { formatDMY, getStatusColor, getAvatar } from "../../../utils/help";
import { showToast } from "../../../utils/toastfy";
import { useDebounce } from "src/utils/debounce";
import { useTranslation } from "react-i18next";
import { render } from "react-dom";


const Consultations = () => {
  const navigate = useNavigate();
const {t} = useTranslation()
  // Pagination
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);

  // Dialog State
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [search,setSearch] = useState('')

  const debouncedSearch = useDebounce(search, 500);
  // API
  const { data, isLoading, isError } = useGetConsultationsListQuery({ search: debouncedSearch });
  const [deleteConsultation] = useDeleteConsultationsMutation();

  const actions = t("Actions")

  /* -------------------- FORMAT DATA -------------------- */
  const consultations = useMemo(() => {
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

  console?.log("result>>>>>",data?.results)

  const paginatedData = useMemo(
    () => consultations.slice(page * limit, page * limit + limit),
    [consultations, page, limit]
  );

  /* -------------------- HANDLERS -------------------- */
  const handleEdit = (row: any) => {
    navigate(`/Page/consultations-Details/${row.id}`);
  };

  const handleDeleteClick = (row: any) => {
    setSelectedRow(row);
    setOpenDelete(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteConsultation(selectedRow.id).unwrap();
      showToast("success", "Consultation deleted successfully");
      // refetch();
    } catch (error: any) {
      showToast("error", error?.data?.msg || "Delete failed");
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
        <span style={{ color: row.status_color }}>{row.status}</span>
      ),
    },
    { key: "scheduled_time", label: t("ScheduledTime") },
    {
      key:"action",
      label:t("Actions"),
      render:(row:any) =>(
        
                <>
                  <Tooltip title="Edit">
                    <IconButton onClick={() => handleEdit(row)}>
                      <EditIcon />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Delete">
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
        <PageHeader title={t('consultations')} >
     <TextField
            name="search_by"
            label={t("SearchConsultations")}
            type="search"
            variant="outlined"
            fullWidth
           value={search}
    onChange={(e) => setSearch(e.target.value)}
          />

        </PageHeader>
      </PageTitleWrapper>

      <Container maxWidth="xl">
        <Card sx={{ minHeight: 500 }}>
          {isLoading ? (
            <Loader />
          ) : consultations.length === 0 ? (
            <Box display="flex" justifyContent="center" p={5}>
              <NoDataFound />
            </Box>
          ) : (
            <Tables
              columns={columns}
              data={paginatedData}
              total={consultations.length}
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

        <Footer />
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
      />
    </>
  );
};

export default Consultations;
