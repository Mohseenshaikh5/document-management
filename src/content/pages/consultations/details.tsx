import React, { useState, useEffect, useMemo } from 'react';
import {
    Container,
    Typography,
    Grid,
    Card,
    CardContent,
    Box,
    Chip,
    Icon,
    useTheme,
    ThemeProvider,
    createTheme,
    CssBaseline,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import GavelIcon from '@mui/icons-material/Gavel';
import DescriptionIcon from '@mui/icons-material/Description';
import StarIcon from '@mui/icons-material/Star';
import { useGetDetailsConsultationsMutation } from '../../../reduxServer/services/consultations';
import { useParams } from "react-router-dom";
import { formatDate } from '../../../utils/help';
import Loader from '../../../components/Loader/index';

// --- Types ---

interface Client {
    id: number;
    first_name: string;
    last_name: string;
    pic: string;
    gender: 'M' | 'F';
}

interface Lawyer {
    id: number;
    account: Omit<Client, 'pic' | 'gender'> & { pic: string; gender: 'M' | 'F' };
    license_number: string;
    experience_years: number;
    bio: string;
    rating_average: string;
}

interface Consultation {
    id: number;
    client: Client;
    lawyer: Lawyer;
    title: string;
    description: string;
    consultation_type: 'Paid' | 'Free';
    status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
    scheduled_time: string;
    created_at: string;
    updated_at: string;
}

interface ConsultationData {
    success: boolean;
    consultation: Consultation;
}

interface AppConfig {
    page_title: string;
    client_card_title: string;
    lawyer_card_title: string;
    consultation_card_title: string;
    background_color: string;
    card_background: string;
    primary_color: string;
    text_color: string;
    secondary_text: string;
    font_family: string;
    font_size: number;
}

// --- Mock Data ---


const defaultConfig: AppConfig = {
    page_title: 'Consultation Details',
    client_card_title: 'Client Information',
    lawyer_card_title: 'Lawyer Information',
    consultation_card_title: 'Consultation Details',
    background_color: '#f0f4f8',
    card_background: '#ffffff',
    primary_color: '#2563eb',
    text_color: '#1f2937',
    secondary_text: '#6b7280',
    font_family: 'Inter',
    font_size: 16,
};








const ConsultationDetails: React.FC = () => {
    const [config, setConfig] = useState<AppConfig>(defaultConfig);
    const theme = useTheme();
    const { id } = useParams();
    const [getDetails, { data, isLoading, error }] = useGetDetailsConsultationsMutation();
    console.log("Received data:", data?.consultation);
    const storeDetails = data?.consultation;
    const clinetDetails = data?.consultation?.client;
    const lawyerDetails = data?.consultation?.lawyer;
    useEffect(() => {
        if (id) {
            getDetails(id);
        }
    }, [id]);




    // Inline helper component for data rows
    const DataRow: React.FC<{ label: string; value: string | JSX.Element; labelColor?: string; valueColor?: string }> = ({ label, value, labelColor, valueColor }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
            <Typography variant="body1" component="span" sx={{ fontWeight: 'bold', mr: 1, color: labelColor || theme.palette.text.primary }}>
                {label}:
            </Typography>
            <Typography variant="body1" component="span" sx={{ color: valueColor || theme.palette.text.secondary }}>
                {value}
            </Typography>
        </Box>
    );

    return (
        <Box

        >
            {
                isLoading ? (<Loader />) : (
                    <Container maxWidth="lg" sx={{ marginTop: "50px" }}>

                        <Grid container spacing={4}>

                            {/* CONSULTATION DETAILS */}
                            <Grid item xs={12} lg={7}>
                                <Grid container spacing={4}>
                                    <Grid item xs={12}>
                                        <Card sx={{ boxShadow: 3, borderRadius: 2, backgroundColor: theme.palette.background.paper }}>
                                            <CardContent>

                                                <Box sx={{ display: "flex", alignItems: "center", mb: 3, pb: 2, borderBottom: `1px solid ${theme.palette.primary.light}` }}>
                                                    <DescriptionIcon sx={{ fontSize: 32, mr: 1.5, color: theme.palette.primary.main }} />
                                                    <Typography variant="h3" sx={{ fontWeight: "bold" }}>
                                                        {config.consultation_card_title}
                                                    </Typography>
                                                </Box>

                                                <Grid container spacing={3}>
                                                    <Grid item xs={12} md={6}>
                                                        <DataRow label="Title" value={storeDetails?.title} />
                                                    </Grid>

                                                    <Grid item xs={12} md={6}>
                                                        <DataRow
                                                            label="Type"
                                                            value={
                                                                <Chip
                                                                    label={storeDetails?.consultation_type}
                                                                    sx={{ backgroundColor: theme.palette.primary.main, color: "white", fontWeight: "medium" }}
                                                                    size="small"
                                                                />
                                                            }
                                                        />
                                                    </Grid>

                                                    <Grid item xs={12} md={6}>
                                                        <DataRow
                                                            label="Status"
                                                            value={
                                                                <Chip
                                                                    label={storeDetails?.status}
                                                                    size="small"
                                                                    sx={{ fontWeight: "medium" }}
                                                                />
                                                            }
                                                        />
                                                    </Grid>

                                                    <Grid item xs={12} md={6}>
                                                        <DataRow label="Scheduled" value={formatDate(storeDetails?.scheduled_time)} />
                                                    </Grid>

                                                    <Grid item xs={12}>
                                                        <DataRow label="Description" value={storeDetails?.description} />
                                                    </Grid>

                                                    <Grid item xs={12} sm={6}>
                                                        <DataRow label="Created" value={formatDate(storeDetails?.created_at)} />
                                                    </Grid>

                                                    <Grid item xs={12} sm={6}>
                                                        <DataRow label="Updated" value={formatDate(storeDetails?.updated_at)} />
                                                    </Grid>
                                                </Grid>

                                            </CardContent>
                                        </Card>
                                    </Grid>
                                    {/* Client Card */}
                                    <Grid item xs={12} >
                                        <Card sx={{ boxShadow: 3, borderRadius: 2, backgroundColor: theme.palette.background.paper }}>
                                            <CardContent>
                                                <Box sx={{ display: "flex", alignItems: "center", mb: 3, pb: 2, borderBottom: `1px solid ${theme.palette.primary.light}` }}>
                                                    <PersonIcon sx={{ fontSize: 32, mr: 1.5, color: theme.palette.primary.main }} />
                                                    <Typography variant="h3" sx={{ fontWeight: "bold" }}>
                                                        {config.client_card_title}
                                                    </Typography>
                                                </Box>

                                                <DataRow label="Name" value={`${clinetDetails?.first_name} ${clinetDetails?.last_name}`} />
                                                <DataRow label="Client ID" value={`#${clinetDetails?.id}`} />
                                                <DataRow label="Gender" value={clinetDetails?.gender === "M" ? "Male" : "Female"} />

                                            </CardContent>
                                        </Card>
                                    </Grid>
                                </Grid>
                            </Grid>

                            {/* LAWYER  */}
                            <Grid item xs={12} lg={5}>
                                <Grid container spacing={4}>

                                    {/* Lawyer Card */}
                                    <Grid item xs={12}>
                                        <Card sx={{ boxShadow: 3, borderRadius: 2, backgroundColor: theme.palette.background.paper }}>
                                            <CardContent>
                                                <Box sx={{ display: "flex", alignItems: "center", mb: 3, pb: 2, borderBottom: `1px solid ${theme.palette.primary.light}` }}>
                                                    <GavelIcon sx={{ fontSize: 32, mr: 1.5, color: theme.palette.primary.main }} />
                                                    <Typography variant="h3" sx={{ fontWeight: "bold" }}>
                                                        {config.lawyer_card_title}
                                                    </Typography>
                                                </Box>

                                                <DataRow label="Name" value={`${lawyerDetails?.account?.first_name} ${lawyerDetails?.account?.last_name}`} />
                                                <DataRow label="License" value={lawyerDetails?.license_number} />
                                                <DataRow label="Experience" value={`${lawyerDetails?.experience_years} years`} />

                                                <DataRow
                                                    label="Rating"
                                                    value={
                                                        <Box sx={{ display: "inline-flex", alignItems: "center" }}>
                                                            <StarIcon sx={{ fontSize: "1rem", color: "#ffb400", mr: .5 }} />
                                                            {parseFloat(lawyerDetails?.rating_average).toFixed(1)}
                                                        </Box>
                                                    }
                                                />

                                                <Box mt={3} pt={3} borderTop={`1px solid ${theme.palette.primary.light}44`}>

                                                    <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1 }}>
                                                        Bio:
                                                    </Typography>
                                                    <Typography variant="body2" sx={{ color: theme.palette.text.secondary }}>
                                                        {lawyerDetails?.bio}
                                                    </Typography>
                                                </Box>
                                            </CardContent>
                                        </Card>
                                    </Grid>



                                </Grid>
                            </Grid>

                        </Grid>

                    </Container>
                )
            }
        </Box>
    );

};



export default function ConsultationApp() {


    return (
        <>

            <ConsultationDetails />


        </>

    );
}

