import { useMemo, useState, useEffect } from 'react';
import {
  Box,
  Card,
  Container,
  Stack,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PageTitleWrapper from '../../../components/PageTitleWrapper';
import PageHeader from '../../../components/pageHeader';
import Tables from '../../../components/Tables';
import Loader from '../../../components/Loader';
import Footer from '../../../components/Footer';
import NoDataFound from '../../../components/NoDataFound';
import AppChip from '../../../components/pageStatusLable/AppChip';
import FormInput from '../../../components/FormFields/FormFields';
import { useGetSpecializationListQuery } from 'src/reduxServer/services/specializations';
import { PageIcons } from 'src/assets/icons';
import AddCases from './component/addCases';

import {
  useDeleteCaseMutation,
  useGetCasesListQuery
} from '../../../reduxServer/services/Cases';

import { showToast } from '../../../utils/toastfy';

const Cases = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [openAddCase, setOpenAddCase] = useState(false);
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [deleteCase] = useDeleteCaseMutation();
  const { data: specializationData } = useGetSpecializationListQuery();
  const [search, setSearch] = useState('');

  const { control, watch } = useForm({
    defaultValues: {
      search: '',
      status: '',
      specialization: '',
      Types: ''
    }
  });

  const filters = watch();

  const { data, isLoading, isError, refetch } = useGetCasesListQuery({
    search: filters.search || '',
    specialization_id: filters.specialization || '',
    status: filters.status || '',
    case_type: filters.Types || ''
  });

  useEffect(() => {
    setPage(0);
  }, [filters.search, filters.status]);

  const handleAddCase = () => {
    setSelectedCase(null);
    setOpenAddCase(true);
  };

  const handleEdit = (row: any) => {
    setSelectedCase(row);
    setOpenAddCase(true);
  };

  const handleDeleteClick = (row: any) => {
    setSelectedCase(row);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    if (!selectedCase?.id) return;

    try {
      await deleteCase(selectedCase.id).unwrap();
      showToast('success', 'Case deleted successfully');
      refetch();
    } catch (error: any) {
      showToast('error', error?.data?.detail || 'Delete failed');
    } finally {
      setOpenDeleteDialog(false);
      setSelectedCase(null);
    }
  };

  const handleDetails = (row: any) => {
    navigate(`/Page/cases-details/${row.id}`);
  };
console.log("cases data>>>",data)

  const casesData = useMemo(() => {
    const list = data?.results ?? [];

    return list
      .filter((item: any) => {
        const searchText = filters.search?.toLowerCase() || '';
        const statusFilter = filters.status || '';

        const matchesSearch =
          !searchText ||
          item.title?.toLowerCase().includes(searchText) ||
          item.court_name?.toLowerCase().includes(searchText) ||
          `${item.client.first_name} ${item.client.last_name}`
            .toLowerCase()
            .includes(searchText);

        const matchesStatus = !statusFilter || item.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .map((item: any) => ({
        id: item.id,
        title: item.title,
        description: item.description || '-',
        status: item.status,
        court_name: item.court_name,
        client: `${item.client.first_name} ${item.client.last_name}`,
        lawyer: item.lawyer
          ? `${item.lawyer.account.first_name} ${item.lawyer.account.last_name}`
          : '-',
        created_at: item.created_at
      }));
  }, [data, filters]);

  const paginatedData = useMemo(
    () => casesData.slice(page * limit, page * limit + limit),
    [casesData, page, limit]
  );
  const specializationOptions = useMemo(() => {
    return (specializationData?.data ?? []).map((item: any) => ({
      label: item.name_en,
      value: item.id
    }));
  }, [specializationData]);

  const columns = [
    {
      key: 'title',
      label: t('Case Title'),
      render: (row: any) => (
        <span
          onClick={() => handleDetails(row)}
          style={{ color: '#1976d2', cursor: 'pointer' }}
        >
          {row.title}
        </span>
      )
    },
    { key: 'description', label: t('Description') },
    { key: 'court_name', label: t('Court Name') },

    {
      key: 'status',
      label: t('Status'),
      render: (row: any) => <span>{row.status}</span>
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

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t('Cases')}
          buttonLabel={t('Add Case')}
          startIcon={<PageIcons.Add />}
          onButtonClick={handleAddCase}
        >
          <Grid container spacing={2}>
            <Stack direction="row" spacing={2}>
              <FormInput
                name="search"
                control={control}
                label={t('Search Cases')}
                rules={{}}
              />

              <FormInput
                name="specialization"
                select
                control={control}
                label={t('Specialization')}
                rules={{}}
                options={specializationOptions}
              />
              <FormInput
                name="Types"
                control={control}
                label={t('Types')}
                rules={{}}
                select
                options={[
                  { label: 'Paid', value: 'Paid' },
                  { label: 'Free', value: 'Free' }
                ]}
              />

              <FormInput
                name="status"
                select
                control={control}
                label={t('Status')}
                rules={{}}
                options={[
                  { label: 'Draft', value: 'Draft' },
                  { label: 'Ongoing', value: 'Ongoing' },
                  { label: 'Closed', value: 'Closed' },
                  { label: 'Rejected', value: 'Rejected' }
                ]}
              />
            </Stack>
          </Grid>
        </PageHeader>
      </PageTitleWrapper>

      <Container maxWidth="xl">
        <Card sx={{ minHeight: 500 }}>
          {isLoading ? (
            <Loader />
          ) : casesData.length === 0 ? (
            <Box p={5} display="flex" justifyContent="center">
              <NoDataFound />
            </Box>
          ) : (
            <Tables
              columns={columns}
              data={paginatedData}
              total={casesData.length}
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

      <AddCases
        open={openAddCase}
        onCancel={() => {
          setOpenAddCase(false);
          setSelectedCase(null);
        }}
        UpdateData={selectedCase}
      />

      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
      >
        <DialogTitle>{t("Confirm Delete")}</DialogTitle>
        <DialogContent>
         {t("Are you sure you want to delete")} <b>{selectedCase?.title}</b>?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>
            {t("Delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default Cases;
