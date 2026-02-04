import { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import {
  Box,
  Card,
  Container,
  IconButton,
  Tooltip,
  Stack
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Tables from '../../../components/Tables';
import PageTitleWrapper from '../../../components/PageTitleWrapper';
import PageHeader from '../../../components/pageHeader';
import Loader from '../../../components/Loader';
import NoDataFound from '../../../components/NoDataFound';
import PageButton from '../../../components/PageButton';
import AppChip from '../../../components/pageStatusLable/AppChip';

import AddLawyer from './components/addLawyer';
import CommonDialog from '../../../utils/commenModel';
import { showToast } from '../../../utils/toastfy';
import { getAvatar } from '../../../utils/help';
import { useForm } from 'react-hook-form';

import {
  useGetLawyerListQuery,
  useDeleteLawyerMutation,
  useActiveLeLawyerStatusMutation,
  useLazySearchLawyersQuery
} from '../../../reduxServer/services/lawyer';
import FormInput from '../../../components/FormFields/FormFields';

import { PageIcons } from 'src/assets/icons';
import { render } from 'react-dom';

const LawyerPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  // Pagination
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);

  // UI State
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [openStatusDialog, setOpenStatusDialog] = useState(false);
  const [loading,setLoading] = useState(false)

  // Data State
  const [selectedLawyer, setSelectedLawyer] = useState<any>(null);
  const statusLawyerRef = useRef<any>(null);

  // API
  const { data, isLoading, refetch } = useGetLawyerListQuery();
  const [deleteLawyer] = useDeleteLawyerMutation();
  const [toggleLawyerStatus] = useActiveLeLawyerStatusMutation();
  const [triggerSearch, { data: searchData, isLoading: isSearchLoading }] =
    useLazySearchLawyersQuery();

  const { control, watch, reset } = useForm({
    defaultValues: {
      search_by: '',
      serach: ''
    }
  });

  const searchBy = watch('search_by');
  const searchText = watch('serach');

  const navigateOnDeshBoard = (row) => {
    navigate(`/Page/lawyerDashboard/${row?.lawyer_profile?.id}`);
  };

  /* -------------------- DATA FORMAT -------------------- */
  const lawyers = useMemo(() => {
    const source =
      searchData?.data?.length > 0 ? searchData.data : data?.data ?? [];

    return source.map((item: any) => ({
      id: item.id,
      pic: item.pic,
      email: item.email,
      gender: item.gender,
      full_name: `${item.first_name} ${item.last_name}`,
      first_name: item.first_name,
      last_name: item.last_name,
      mobile: item.mobile,
      status: item.is_active,
      lawyer_profile: item.lawyer_profile
    }));
  }, [data, searchData]);

  const paginatedData = useMemo(
    () => lawyers.slice(page * limit, page * limit + limit),
    [lawyers, page, limit]
  );

  const handleSearch = async () => {
    try {
      await triggerSearch({
        search: searchText,
        search_by: searchBy
      }).unwrap();

      reset({
        search_by: '',
        serach: ''
      });
    } catch (error) {
      showToast('error', 'Search failed');
    }
  };

  /* -------------------- HANDLERS -------------------- */
  const handleAdd = () => {
    setSelectedLawyer(null);
    setOpenAddModal(true);
  };

  const handleEdit = (row: any) => {
    setSelectedLawyer(row);
    setOpenAddModal(true);
  };

  const handleDeleteClick = (row: any) => {
    setSelectedLawyer(row);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    try {
      setLoading(true)
      await deleteLawyer(selectedLawyer.id).unwrap();
      showToast('success', 'Lawyer deleted successfully');
      refetch();
      setLoading(false)
    } catch (error: any) {
      showToast('error', error?.data?.msg || 'Delete failed');
      setLoading(false)

    } finally {
      setOpenDeleteDialog(false);
    }
  };

  const handleStatusClick = (row: any) => {
    statusLawyerRef.current = row;
    setOpenStatusDialog(true);
  };

  const confirmStatusChange = async () => {
    try {
      setLoading(true)

      const action = statusLawyerRef.current.status ? 'deactivate' : 'activate';
      await toggleLawyerStatus({
        id: statusLawyerRef.current.id,
        action
      }).unwrap();
      showToast('success', `Lawyer ${action}d successfully`);
      refetch();
      setLoading(false)
    } catch {
      showToast('error', 'Failed to update lawyer status');
      setLoading(false)
    } finally {
      setOpenStatusDialog(false);
    }
  };

  /* -------------------- TABLE COLUMNS -------------------- */
  const columns = [
    {
      key: 'pic',
      label: t('User'),
      render: (row: any) => (
        <img
          src={getAvatar(row.pic, row.gender)}
          alt="avatar"
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            objectFit: 'cover'
          }}
        />
      )
    },
    {
      key: 'full_name',
      label: t('Name'),
      render: (row: any) => (
        <span
          style={{
            color: '#1976d2',
            cursor: 'pointer'
          }}
          onClick={() => navigateOnDeshBoard(row)}
        >
          {row.full_name}
        </span>
      )
    },
    { key: 'email', label: t('email') },
    { key: 'mobile', label: t('mobile') },
    {
      key: 'status',
      label: t('Status'),
      render: (row: any) => (
        <PageButton variant="text" onClick={() => handleStatusClick(row)}>
          <AppChip
            label={row.status ? t('Active') : t('Inactive')}
            variantType={row.status ? 'success' : 'error'}
          />
        </PageButton>
      )
    },

    {
      key: 'actions',
      label: t('Actions'),
      render: (row: any) => (
        <>
          <Tooltip title="Edit">
            <IconButton onClick={() => handleEdit(row)}>
              <EditIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title="Delete">
            <IconButton color="error" onClick={() => handleDeleteClick(row)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </>
      )
    }
  ];

  const option = [
    { value: '', label: 'All' },
    { value: 'name', label: 'Name' },
    { value: 'email', label: 'Email' },
    { value: 'mobile', label: 'Mobile No' },
    { value: 'license_number', label: 'License Number' }
  ];

  /* -------------------- RENDER -------------------- */
  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t('lawyer_list')}
          buttonLabel={t('addNew')}
          startIcon={<PageIcons.Add />}
          onButtonClick={handleAdd}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <FormInput
              name="search_by"
              label={t('search_lawyer')}
              type="search"
              variant="outlined"
              select={true}
              options={option}
              control={control}
              rules={{ required: '' }}
             sx={{marginLeft:"20px"}}

            />
            <FormInput
              name="serach"
              label={t('search_lawyer')}
              type="search"
              variant="outlined"
              control={control}
              rules={{ required: '' }}
            />
            <PageButton variant="contained" onClick={handleSearch}>
              {t('search')}
            </PageButton>
          </Stack>
        </PageHeader>
      </PageTitleWrapper>

      <Container maxWidth="xl">
        <Card sx={{ minHeight: 500 }}>
          {isLoading ? (
            <Loader />
          ) : lawyers.length === 0 ? (
            <Box display="flex" justifyContent="center" p={5}>
              <NoDataFound />
            </Box>
          ) : (
            <Tables
              columns={columns}
              data={paginatedData}
              total={lawyers.length}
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

      {/* Add / Edit */}
      <AddLawyer
        open={openAddModal}
        onCancel={() => setOpenAddModal(false)}
        UpdateData={selectedLawyer}
      />

      {/* Delete Dialog */}
      <CommonDialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        title={t('deleteConform')}
        content={selectedLawyer?.full_name}
        onConfirm={confirmDelete}
        confirmText={t('Confirm')}
        cancelText={t('Cancel')}
        loading={loading}
      />

      {/* Status Dialog */}
      <CommonDialog
        open={openStatusDialog}
        onClose={() => setOpenStatusDialog(false)}
        title={t("lawyer_status_alert")}
        content={statusLawyerRef.current?.full_name}
        onConfirm={confirmStatusChange}
        confirmText={t("Confirm")}
        loading={loading}

      />
    </>
  );
};

export default LawyerPage;
