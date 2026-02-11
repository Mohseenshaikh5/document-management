import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  Chip,
  Container,
  Grid,
  IconButton,
  Stack,
  TextField,
  Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import Tables from '../../../components/Tables';
import PageTitleWrapper from '../../../components/PageTitleWrapper';
import PageHeader from '../../../components/pageHeader';
import NoDataFound from '../../../components/NoDataFound';
import CommonDialog from '../../../utils/commenModel';
import { useTranslation } from 'react-i18next';
import FormInputPage from 'src/components/FormFields/PageInput';

const Clients = () => {
  const { t } = useTranslation();

  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);

  const [openDelete, setOpenDelete] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [statusValue, setStatusValue] = useState('');

  const [clients, setClients] = useState([
    {
      id: 1,
      name: 'Ayesha Khan',
      email: 'ayesha@mail.com',
      mobile: '9876543210',
      status: 'active'
    },
    {
      id: 2,
      name: 'Rahul Sharma',
      email: 'rahul@mail.com',
      mobile: '9123456780',
      status: 'deactive'
    },
    {
      id: 3,
      name: 'Fatima Noor',
      email: 'fatima@mail.com',
      mobile: '9988776655',
      status: 'active'
    }
  ]);

  /* 🔍 FILTER LOGIC */
  const filteredClients = useMemo(() => {
    const searchValue = search.toLowerCase();

    return clients.filter((c) => {
      let matchesSearch = true;

      if (searchValue) {
        if (searchType === 'name') {
          matchesSearch = c.name.toLowerCase().includes(searchValue);
        } else if (searchType === 'email') {
          matchesSearch = c.email.toLowerCase().includes(searchValue);
        } else if (searchType === 'mobile') {
          matchesSearch = c.mobile.includes(searchValue);
        } else {
          matchesSearch =
            c.name.toLowerCase().includes(searchValue) ||
            c.email.toLowerCase().includes(searchValue) ||
            c.mobile.includes(searchValue);
        }
      }

      const matchesStatus = statusValue ? c.status === statusValue : true;
      return matchesSearch && matchesStatus;
    });
  }, [clients, search, searchType, statusValue]);

  const totalCount = filteredClients.length;

  const handleDeleteClick = (row: any) => {
    setSelectedRow(row);
    setOpenDelete(true);
  };

  const confirmDelete = async () => {
    setLoading(true);
    setClients((prev) => prev.filter((c) => c.id !== selectedRow.id));
    setLoading(false);
    setOpenDelete(false);
  };

  const columns = [
    { key: 'name', label: t('Name') },
    { key: 'email', label: t('Email') },
    { key: 'mobile', label: t('MobileNumber') },
    {
      key: 'status',
      label: t('Status'),
      render: (row: any) => (
        <Chip
          label={row.status === 'active' ? t('Active') : t('Deactive')}
          color={row.status === 'active' ? 'success' : 'error'}
          size="small"
        />
      )
    },
    {
      key: 'action',
      label: t('Actions'),
      render: (row: any) => (
        <Tooltip title={t('Delete')}>
          <IconButton color="error" onClick={() => handleDeleteClick(row)}>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      )
    }
  ];

  return (
    <>
      <PageTitleWrapper>
        <Container maxWidth="xl">
          <Grid container alignItems="center" spacing={2}>
            <Grid item xs={12} md={4}>
              <PageHeader title={t('Clients')} />
            </Grid>

            <Grid item xs={12} md={8}>
              <Stack direction="row" spacing={1} justifyContent="flex-end">
                <Box sx={{ minWidth: 120 }}>
                  <FormInputPage
                    select
                    value={searchType}
                    onChange={setSearchType}
                    options={[
                      { label: t('All'), value: 'all' },
                      { label: t('Name'), value: 'name' },
                      { label: t('Email'), value: 'email' },
                      { label: t('MobileNumber'), value: 'mobile' }
                    ]}
                  />
                </Box>

                <TextField
                  label={t('Search')}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </PageTitleWrapper>

      <Container maxWidth="xl">
        <Card sx={{ minHeight: 500 }}>
          {filteredClients.length === 0 ? (
            <Box display="flex" justifyContent="center" p={5}>
              <NoDataFound />
            </Box>
          ) : (
            <Tables
              columns={columns}
              data={filteredClients}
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

      <CommonDialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        title={t('DeleteConfirm')}
        content={selectedRow?.name}
        onConfirm={confirmDelete}
        confirmText={t('Confirm')}
        cancelText={t('Cancel')}
        loading={loading}
      />
    </>
  );
};

export default Clients;
