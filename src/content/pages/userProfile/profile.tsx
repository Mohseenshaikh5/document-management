    // MuiUserProfile.js
    import React, { useState } from 'react';
    import {
        Box, Grid, Card, CardContent, Avatar, Tabs, Tab, Rating, Chip, Divider,
        IconButton
    } from '@mui/material';
    import {
        Star as StarIcon, EmailOutlined, PinDrop, Phone,
        Web, AccountCircle,
    } from '@mui/icons-material';
    import EditIcon from "@mui/icons-material/Edit";
    import PageButton from '../../../components/PageButton';
    import PageTypography from '../../../components/PageTypography/PageTypography';
    import { apiUrl } from '../../../utils/apis';
    import Loader from '../../../components/Loader/index';
    import { useTranslation } from 'react-i18next';

    const Profile = ({ data, onhandle, handleEditProfile, handleStaffProfile }) => {
        const { t } = useTranslation();
        // Destructure necessary data
        const account = data?.account;
        const lawyerProfile = data?.lawyer_profile;
        const ImgUrl = apiUrl?.imgUrl

        // State for the active tab
        const [activeTab, setActiveTab] = useState(0); 


        if (!account) {
            return <Loader size={60} />;
        }

        // --- Derived Data ---
        const fullName = `${account.first_name} ${account.last_name}`;
        const location = account.city || 'N/A';
        const primaryRole = account.groups[account.groups.length - 1] || 'User';
        const specializations = lawyerProfile?.specializations?.map(spec => spec.name_en) || [];
        const experienceYears = lawyerProfile?.experience_years || 'N/A';
        const rating = parseFloat(lawyerProfile?.rating_average) || 0;
        const adminStaffProfile = data?.admin_staff_profile;

        const getGenderDisplay = (code) => {
            if (!code) return 'N/A';
            return code === 'M' ? 'Male' : code === 'F' ? 'Female' : code;
        }

        sessionStorage.setItem('pic', account.pic);

        const handleTabChange = (event, newValue) => {
            setActiveTab(newValue);
        };

        return (
            <Card sx={{ maxWidth: 900, margin: '20px auto', boxShadow: 3 }}>
                <CardContent>
                    {/* --- Profile Header Section --- */}
                    <Grid container spacing={3} sx={{ pb: 2 }}>

                        <Grid item md={2} sm={12}>
                            <Avatar
                                alt={fullName}
                                src={account.pic || 'https://via.placeholder.com/150'}
                                sx={{ width: 120, height: 120, margin: '0 auto' }}
                                variant="rounded"
                            />
                        </Grid>

                        <Grid item md={7} sm={12}>
                            <PageTypography variant="h4" component="h1" fontWeight={600}>
                                {fullName}
                            </PageTypography>


                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                <PageTypography variant="subtitle1" color="text.secondary" mr={1}>
                                    {primaryRole}
                                </PageTypography>
                                <PinDrop fontSize="small" color="action" />
                                <PageTypography variant="subtitle1" color="text.secondary">
                                    {location}
                                </PageTypography>
                            </Box>

                            {/* Ranking */}
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                                <PageTypography variant="h5" fontWeight={700} mr={1}>
                                    {rating.toFixed(1)}
                                </PageTypography>
                                <Rating
                                    value={rating}
                                    precision={0.5}
                                    readOnly
                                    max={5}
                                    emptyIcon={<StarIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
                                />
                            </Box>


                            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
                                <PageButton
                                    variant="contained"
                                    onClick={onhandle}
                                >
                                    {t('Update Profile')}
                                </PageButton>
                            </Box>

                        </Grid>



                    </Grid>

                    {/* --- Tabs Navigation --- */}
                    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
                        <Tabs value={activeTab} onChange={handleTabChange} aria-label="profile tabs">
                            <Tab label={
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    {t('About Profile')}
                                </Box>
                            } value={0} />
                            <Tab label={
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    {t('Lawyer Profile')}
                                </Box>
                            } value={1} />
                        </Tabs>
                    </Box>

                    {/* --- Tab Content --- */}
                    <Box sx={{ pt: 2 }}>
                        {/* About Tab Content */}
                        {activeTab === 0 && (
                            <>
                                <Grid container spacing={4}>
                                    <Grid item xs={12} md={6}>
                                        <Box mb={3}>
                                            <PageTypography variant="overline" color="text.secondary" gutterBottom>
                                                {t('PROFESSIONAL INFO')}
                                            </PageTypography>
                                            <Divider sx={{ mb: 1 }} />
                                            <Box mb={2}>
                                                <Box display="flex" alignItems="center" gap={1}>
                                                    <PageTypography variant="body1" fontWeight={600}>
                                                        {primaryRole}
                                                        <Chip
                                                            label={t("Primary")}
                                                            size="small"
                                                            color="primary"
                                                            sx={{ ml: 1 }}
                                                        />
                                                    </PageTypography>

                                                    <IconButton
                                                        size="small"
                                                        onClick={() => handleEditProfile()}
                                                    >
                                                        <EditIcon fontSize="small" color='primary' />
                                                    </IconButton>
                                                </Box>

                                                <PageTypography variant="body2" color="text.secondary">
                                                    {t('License:')} <strong>{lawyerProfile?.license_number || "N/A"}</strong>
                                                </PageTypography>

                                                <PageTypography variant="body2" color="text.secondary">
                                                    {t('Experience:')} <strong>{experienceYears} {t('years')}</strong>
                                                </PageTypography>
                                            </Box>

                                            <Box>
                                                <PageTypography variant="body1" fontWeight={600}>
                                                    {t('Other Roles')}
                                                    <Chip label="Secondary" size="small" color="default" sx={{ ml: 1 }} />
                                                </PageTypography>
                                                <PageTypography variant="body2" color="text.secondary">
                                                    {account.groups.filter(g => g !== primaryRole).join(', ') || 'N/A'}
                                                </PageTypography>
                                            </Box>
                                        </Box>


                                        <Box>
                                            <PageTypography variant="overline" color="text.secondary" gutterBottom>
                                                {t('SPECIALIZATIONS')}
                                            </PageTypography>
                                            <Divider sx={{ mb: 1 }} />
                                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                                {specializations.map((spec, index) => (
                                                    <Chip key={index} label={spec} variant="outlined" size="small" />
                                                ))}
                                            </Box>
                                        </Box>
                                    </Grid>


                                    <Grid item xs={12} md={6}>

                                        {/* Contact Information */}
                                        <Box mb={3}>
                                            <PageTypography variant="overline" color="text.secondary" gutterBottom>
                                                {t('CONTACT INFORMATION')}
                                            </PageTypography>
                                            <Divider sx={{ mb: 1 }} />
                                            <Box display="flex" alignItems="center"  mb={1}>
                                                <Phone fontSize="small" color="action" sx={{ mr: 1 }} />
                                                <PageTypography variant="body2" component="span" fontWeight={600}>{t('Phone')}:</PageTypography>
                                                <PageTypography variant="body2" ml={2}>{account.mobile}</PageTypography>
                                            </Box>
                                            <Box display="flex" alignItems="center" mb={1}>
                                                <PinDrop fontSize="small" color="action" sx={{ mr: 1 }} />
                                                <PageTypography variant="body2" component="span" fontWeight={600}>{t('Address')}:</PageTypography>
                                                <PageTypography variant="body2" ml={2}>{account.address}</PageTypography>
                                            </Box>
                                            <Box display="flex" alignItems="center" mb={1}>
                                                <EmailOutlined fontSize="small" color="action" sx={{ mr: 1 }} />
                                                <PageTypography variant="body2" component="span" fontWeight={600}>{t('E-mail')}:</PageTypography>
                                                <PageTypography variant="body2" ml={2}>{account.email}</PageTypography>
                                            </Box>
                                            <Box display="flex" alignItems="center" mb={1}>
                                                <Web fontSize="small" color="action" sx={{ mr: 1 }} />
                                                <PageTypography variant="body2" component="span" fontWeight={600}>{t('Bio/Site')}:</PageTypography>
                                                <PageTypography variant="body2" ml={2}>{lawyerProfile?.bio || 'N/A'}</PageTypography>
                                            </Box>
                                        </Box>


                                        <Box>
                                            <PageTypography variant="overline" color="text.secondary" gutterBottom>
                                                {t('BASIC INFORMATION')}
                                            </PageTypography>
                                            <Divider sx={{ mb: 1 }} />
                                            <Box display="flex" alignItems="center" mb={1}>
                                                <PageTypography variant="body2" component="span" fontWeight={600} sx={{ width: '80px' }}>{t('ID')}:</PageTypography>
                                                <PageTypography variant="body2">{account.id}</PageTypography>
                                            </Box>
                                            <Box display="flex" alignItems="center" mb={1}>
                                                <PageTypography variant="body2" component="span" fontWeight={600} sx={{ width: '80px' }}>{t('Gender:')}</PageTypography>
                                                <PageTypography variant="body2">{getGenderDisplay(account.gender)}</PageTypography>
                                            </Box>
                                        </Box>

                                    </Grid>
                                </Grid>
                                {adminStaffProfile && (
                                    <Grid item md={3} sm={12}>
                                        <Card sx={{
                                            p: 2,
                                            border: '1px solid #ddd',
                                            borderRadius: 1,
                                            height: '100%'
                                        }}>
                                            <Box display="flex" alignItems="center" gap={1} sx={{ mb: 1 }}>
                                                <PageTypography variant="subtitle2" component="div" fontWeight={600} color="text.primary" >
                                                    <AccountCircle sx={{ fontSize: 18, verticalAlign: 'middle', mr: 0.5 }} />
                                                    {t('Admin Staff Status')}
                                                </PageTypography>
                                                <IconButton
                                                    size="small"
                                                    onClick={() => handleStaffProfile()}
                                                >
                                                    <EditIcon fontSize="small" color='primary' />
                                                </IconButton>
                                            </Box>
                                            <Divider sx={{ mb: 1 }} />
                                            <Box display="flex" alignItems="center" mb={1}>
                                                <PageTypography variant="body2" component="span" fontWeight={600}>{t('Employee ID:')}</PageTypography>
                                                <PageTypography variant="body2" ml={1}>{adminStaffProfile.employee_id}</PageTypography>
                                            </Box>
                                            <Box display="flex" alignItems="center" mb={1}>
                                                <PageTypography variant="body2" component="span" fontWeight={600}>{t('Joined:')}</PageTypography>
                                                <PageTypography variant="body2" ml={1}>{adminStaffProfile.date_joined}</PageTypography>
                                            </Box>
                                            <Box sx={{ mt: 1 }}>
                                                <Chip
                                                    label={adminStaffProfile.is_active_staff ? t("Staff Active") : t("Staff Inactive")}
                                                    color={adminStaffProfile.is_active_staff ? "success" : "error"}
                                                    size="small"
                                                />
                                            </Box>
                                        </Card>
                                    </Grid>
                                )}
                            </>
                        )}

                        {/* Timeline Tab Content (Placeholder) */}
                        {activeTab === 1 && (
                            <Box sx={{ p: 0 }}>
                                <Grid container spacing={4}>

                                    {/* Detailed Specializations */}
                                    <Grid item xs={12}>
                                        <PageTypography variant="overline" color="text.secondary" gutterBottom>
                                            {t('Specialization Details')}
                                        </PageTypography>
                                        <Divider sx={{ mb: 1 }} />

                                        {lawyerProfile?.specializations?.map((spec) => (
                                            <Card
                                                key={spec.id}
                                                sx={{
                                                    mb: 3,
                                                    p: 2,
                                                    borderLeft: "4px solid #007bff",
                                                    borderBottom: '1px solid #ddd',
                                                }}
                                            >
                                                <PageTypography variant="h6" component="h3" color="primary">
                                                    {spec.name_en}
                                                </PageTypography>

                                                <PageTypography variant="body2" color="text.secondary" gutterBottom>
                                                    {spec.name_ar}
                                                </PageTypography>

                                                <PageTypography variant="body2">
                                                    {spec.description_en}
                                                </PageTypography>
                                            </Card>
                                        ))}

                                        {!lawyerProfile?.specializations && (
                                            <Box sx={{ textAlign: "center" }}>
                                                <PageTypography mt={5} variant="h5" color="text.disabled">
                                                    {t("No_specializations_found")}
                                                </PageTypography>
                                            </Box>
                                        )}
                                    </Grid>

                                </Grid>
                            </Box>
                        )}

                    </Box>

                </CardContent>
            </Card>
        );
    };

    export default Profile;