import Tables from "../../../components/Tables";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Box, Card, Container, IconButton, Tooltip } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import PageTitleWrapper from "../../../components/PageTitleWrapper";
import PageHeader from "../../../components/pageHeader";
import { useGetConsultationsListQuery, useDeleteConsultationsMutation } from "../../../reduxServer/services/consultations";
import { formatDMY, getStatusColor } from "../../../utils/help";
import { MaleImage, FemaleImage } from "../../../utils/image";
import { baseUrl } from "../../../utils/apis";
import Loader from "../../../components/Loader";
import Footer from "../../../components/Footer";
import { showToast } from "../../../utils/toastfy";
import CommonDialog from "../../../utils/commenModel";
import { useNavigate } from "react-router-dom";
import NoDataFound from "../../../components/NoDataFpound";


interface ConsultationsValues {
  client_id?: number | string;
  lawyer_id: number | string;
  title: string;
  description: string;
  consultation_type: string;
  status: string;
  scheduled_time: string;



}



const Consultations = () => {
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [getData, setGetData] = useState([])
  const [deleteData, setDeleteData] = useState({
    title: "",
    id: ""
  })
  const [openAlert, setOpenAlert] = useState(false);
  const navigate = useNavigate();



  const { data, isLoading, refetch } = useGetConsultationsListQuery()
  const [deleteConsultation] = useDeleteConsultationsMutation()
  const ImgUrl = `${baseUrl}accounts`

  useEffect(() => {
    if (data?.case) {
      const formatted = data.case.map((item) => ({
        id: item.id,
        pic: item.client.pic,
        gender: item.client.gender,
        full_name: `${item.client.first_name} ${item.client.last_name}`,
        title: item.title,
        consultation_type: item.consultation_type,
        status: item.status,
        status_color: getStatusColor(item.status),
        scheduled_time: formatDMY(item?.scheduled_time),
        client_id: item.client.id,
      }));

      setGetData(formatted);
    }
  }, [data]);

  const paginatedData = useMemo(() => {
    return getData.slice(page * limit, page * limit + limit);
  }, [getData, page, limit]);

  console.log("paginatedData>>>", getData)


  const getAvatar = (pic?: string, gender?: string): string => {
    console.log("MaleImage>>>>", `${ImgUrl}${pic}`)
    if (pic) return `${ImgUrl}${pic}`;
    if (gender === "M") return MaleImage;
    if (gender === "F") return FemaleImage;

    return MaleImage;
  };



  const columns = [
    {
      key: "pic",
      label: "User",
      render: (row) => (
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
      key: "full_name", label: "Name",
      render: (row) => (
        <span
          onClick={() => navigate(`/Page/consultations-Details/${row.id}`)}
          style={{
            color: "blue",
            textDecoration: "underline",
            cursor: "pointer",
          }}
        >
          {row.full_name}
        </span>
      ),
    },
    { key: "title", label: "Consultation Title" },
    {
      key: "status",
      label: "Status",
      render: (row) => (
        <span style={{ color: row.status_color }}>
          {row.status}
        </span>
      )
    },
    { key: "scheduled_time", label: "Scheduled Time" },

  ];



  const handleEdit = (row: any) => {
    console.log("Update Data>>>>>", row)



  }
  const handleDelete = (row: any) => {
    setOpenAlert(true)
    setDeleteData(row)
    console.log("Delete id>>>", row)
  };

  const confirmDelete = async () => {
    if (!deleteData?.id) return;

    try {
      const res = await deleteConsultation(deleteData?.id).unwrap();
      showToast("success", res.message);
      refetch();
      setOpenAlert(false)
    } catch (err) {
      console.error(err);
      showToast("error", err?.data?.details || "Failed to delete Consultation");
      setOpenAlert(false)
    }
  }

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={"Consultations List"}
        />
      </PageTitleWrapper>
      <Container maxWidth="lg" >
        <Box >
          <Card sx={{ minHeight: "500px", }}>
            {
              isLoading ? (
                <Loader />
              ) : getData.length === 0 ? (
                <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
                  <NoDataFound />
                </Box>
              ) : (
                <Tables
                  columns={columns}
                  data={paginatedData}     
                  total={getData.length}
                  page={page}
                  limit={limit}
                  onPageChange={(e, newPage) => setPage(newPage)}
                  onLimitChange={(e) => {
                    setLimit(parseInt(e.target.value));
                    setPage(0);
                  }}
                  actions={(row) => (
                    <>
                      <Tooltip title="Edit">
                        <IconButton onClick={() => handleEdit(row)}>
                          <EditIcon />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Delete">
                        <IconButton color="error" onClick={() => handleDelete(row)}>
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </>
                  )}
                />
              )
            }


          </Card>
          <Footer />
        </Box>
      </Container>

      <CommonDialog
        open={openAlert}
        onClose={() => setOpenAlert(false)}
        title="Are you sure you want to delete this Consultation ?"
        content={deleteData?.title}
        onConfirm={confirmDelete}
        confirmText="Confirm"
      />
    </>
  );
};

export default Consultations;
