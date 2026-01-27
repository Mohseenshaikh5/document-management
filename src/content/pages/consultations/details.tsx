import { useEffect, useMemo, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Chip,
  useTheme,
  Stack,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import GavelIcon from "@mui/icons-material/Gavel";
import DescriptionIcon from "@mui/icons-material/Description";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";
import EditIcon from "@mui/icons-material/Edit";
import { IconButton } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { useParams } from "react-router-dom";

import { useGetDetailsConsultationsQuery } from "../../../reduxServer/services/consultations";
import { getConsultationStatusColor, formatDate, statusColorMap } from "../../../utils/help";
import Loader from "../../../components/Loader";
import NoDataFound from "../../../components/NoDataFound";
import PageTypography from "src/components/PageTypography/PageTypography";
import AddConsultationDialog from "./addConsultations";
import DocumentsSection from "./documentData";
import PageTitleWrapper from "src/components/PageTitleWrapper";
import PageHeader from "src/components/pageHeader";
import { InputOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import ChatLauncher from "../adminChat/ChatFloatingButton";
import AdminChatDrawer from "../adminChat/ChatWidget";


/* -------------------------------------------------------------------------- */
/*                               Reusable UI                                  */
/* -------------------------------------------------------------------------- */

const SectionCard = ({
  icon,
  title,
  children,
  action
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) => {
  const theme = useTheme();

  return (
    <Card sx={{ boxShadow: 3, borderRadius: 2 }}>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 3,
            pb: 2,
            borderBottom: `1px solid ${theme.palette.primary.light}`
          }}
        >
          {/* Left: Icon + Title */}
          <Box display="flex" alignItems="center">
            {icon}
            <Typography variant="h5" fontWeight={700}>
              {title}
            </Typography>
          </Box>

          {/* Right: Action (Edit icon) */}
          {action}
        </Box>
        {children}
      </CardContent>
    </Card>
  );
};

const DataRow = ({
  label,
  value
}: {
  label: string;
  value?: React.ReactNode;
}) => (
  <Box display="flex" mb={1.5}>
    <Typography fontWeight={600} mr={1}>
      {label}:
    </Typography>
    <Typography color="text.secondary">{value || '-'}</Typography>
  </Box>
);



const ConsultationDetails = () => {
  const theme = useTheme();
  const { id } = useParams()
  const [openModel, setOpenModel] = useState(false)
  const [isLawyer, setIsLawyer] = useState(false)
  const [isSpecialization, setIsSpecialization] = useState(false)
  // const [getDetails, { data, isLoading }] = useGetDetailsConsultationsMutation();
  const { data, isLoading, refetch, } = useGetDetailsConsultationsQuery(id!, { skip: !id, });
  const navigate = useNavigate()
  const [openChat, setOpenChat] = useState(false);
  const [userDrawerOpen, setUserDrawerOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [updateStatus, setUpdateStatus] = useState(false);

  const onhandleClose = () => {
    setUserDrawerOpen(false)
  }
  // useEffect(() => {
  //   if (id) getDetails(id);
  // }, [id, getDetails]);

  const consultation = useMemo(() => data?.consultation, [data]);
  const client = consultation?.client;
  const lawyer = consultation?.lawyer;
  const specialization = consultation?.specialization;
  const documents = consultation?.documents || [];

  const onCheckLawyer = () => {
    setOpenModel(true)
    setIsLawyer(true)
  }
  const onCheckSpecialization = () => {
    setOpenModel(true)
    setIsSpecialization(true)
  }

  const onCloseModel = () => {
    setOpenModel(false)
    setIsLawyer(false)
    setIsSpecialization(false)
    setUpdateStatus(false)

  }

  const handleOpenStatus = () => {
    setOpenModel(true)
    setUpdateStatus(true)
  }

  // 🔹 LOADING
  if (isLoading) {
    return <Loader />;
  }

  // 🔹 NO DATA / INVALID ID
  if (!consultation) {
    return <NoDataFound />;
  }

  return (
    <>
      <PageTitleWrapper>
        <PageHeader title={"Consultations Dtails"}
          onButtonClick={() => { navigate(`/Page/documents/${consultation?.id}`) }}
          buttonLabel={"Documnets"}

        />
      </PageTitleWrapper>
      <Container maxWidth="xl" sx={{ mt: 6 }}>
        <Grid container spacing={4}>
          {/* ---------------- Consultation & Client ---------------- */}
          <Grid item xs={12} lg={7}>
            <Grid container spacing={4}>
              {/* Consultation */}
              <Grid item xs={12}>
                <SectionCard
                  title="Consultation Details"
                  icon={
                    <DescriptionIcon
                      sx={{ fontSize: 32, mr: 1.5, color: theme.palette.primary.main }}
                    />
                  }
                  action={
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => setOpenModel(true)}
                    >
                      <EditIcon />
                    </IconButton>
                  }
                >
                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <DataRow label="Title" value={consultation?.title} />
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <DataRow
                        label="Type"
                        value={
                          <Chip
                            label={consultation?.consultation_type}
                            color="primary"
                            size="small"
                          />
                        }
                      />
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Stack direction="row" alignItems="center" spacing={1}>
                      <DataRow
                        label="Status"
                        value={
                          <Chip
                            label={consultation?.status}
                            size="small"
                            sx={{
                              bgcolor: getConsultationStatusColor(consultation?.status),
                              color: "#fff",
                              fontWeight: 500,
                              textTransform: "capitalize",
                            }}
                          />
                        }
                      />
                        <IconButton
                      size="small"
                      color="primary"
                      onClick={handleOpenStatus}
                    >
                      <EditIcon />
                    </IconButton>
                    </Stack>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <DataRow
                        label="Scheduled"
                        value={formatDate(consultation?.scheduled_time)}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <DataRow
                        label="Description"
                        value={consultation?.description}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <DataRow
                        label="Created"
                        value={formatDate(consultation?.created_at)}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <DataRow
                        label="Updated"
                        value={formatDate(consultation?.updated_at)}
                      />
                    </Grid>
                  </Grid>
                </SectionCard>
              </Grid>

              {/* Specialization */}
              <Grid item xs={12}>
                <SectionCard
                  title="Specialization"
                  icon={
                    <LocalLibraryIcon
                      sx={{ fontSize: 32, mr: 1.5, color: theme.palette.primary.main }}
                    />
                  }
                  action={
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={onCheckSpecialization}
                    >
                      <EditIcon />
                    </IconButton>
                  }
                >
                  <DataRow
                    label="Name"
                    value={specialization?.name_en}
                  />

                  <DataRow
                    label="Description"
                    value={specialization?.description_en}
                  />
                  <DataRow
                    label="Name"
                    value={specialization?.name_ar}
                  />

                  <DataRow
                    label="Description"
                    value={specialization?.description_ar}
                  />
                </SectionCard>
              </Grid>

            </Grid>
          </Grid>


          <Grid item xs={12} lg={5}>
            <Grid container spacing={4}>



              {/* Lawyer */}
              <Grid item xs={12}>
                <SectionCard
                  title="Lawyer Information"
                  icon={
                    <GavelIcon
                      sx={{ fontSize: 32, mr: 1.5, color: theme.palette.primary.main }}
                    />
                  }
                  action={
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={onCheckLawyer}
                    >
                      <EditIcon />
                    </IconButton>
                  }
                >
                  {!lawyer?.account ? (
                    <PageTypography sx={{
                      textAlign: "center"
                    }}>
                      No Lawyer Information
                    </PageTypography>
                  ) : (
                    <>
                      <DataRow
                        label="Name"
                        value={`${lawyer?.account?.first_name} ${lawyer?.account?.last_name}`}
                      />
                      <DataRow label="License" value={lawyer?.license_number} />
                      <DataRow
                        label="Experience"
                        value={`${lawyer?.experience_years} years`}
                      />

                      <DataRow
                        label="Rating"
                        value={
                          <Box display="flex" alignItems="center">
                            <StarIcon sx={{ fontSize: 16, color: "#ffb400", mr: 0.5 }} />
                            {Number(lawyer?.rating_average || 0).toFixed(1)}
                          </Box>
                        }
                      />

                      <Box mt={3} pt={3} borderTop={`1px solid ${theme.palette.divider}`}>
                        <Typography fontWeight={600} mb={1}>
                          Bio
                        </Typography>
                        <Typography color="text.secondary">
                          {lawyer?.bio || "-"}
                        </Typography>
                      </Box>
                    </>
                  )}
                </SectionCard>
              </Grid>

              {/* Client */}
              <Grid item xs={12}>
                <SectionCard
                  title="Client Information"
                  icon={
                    <PersonIcon
                      sx={{ fontSize: 32, mr: 1.5, color: theme.palette.primary.main }}
                    />
                  }
                >
                  <DataRow
                    label="Name"
                    value={`${client?.first_name} ${client?.last_name}`}
                  />
                  <DataRow label="Client ID" value={`#${client?.id}`} />
                  <DataRow
                    label="Gender"
                    value={client?.gender === "M" ? "Male" : "Female"}
                  />
                </SectionCard>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
      <AddConsultationDialog open={openModel} onClose={onCloseModel}
        data={consultation}
        isLawyer={isLawyer}
        isSpecialization={isSpecialization}
        isStatus={updateStatus}
      />

      {
        !userDrawerOpen && <ChatLauncher onClick={() => setUserDrawerOpen(true)} />
      }




      <AdminChatDrawer
        open={userDrawerOpen}
        onClose={onhandleClose}
        consultationId={Number(consultation?.id)}
        caseId={null} />
    </>
  );
};

export default ConsultationDetails;
