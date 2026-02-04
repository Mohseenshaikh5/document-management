import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  Container,
  Grid,
  IconButton,
  Stack,
  TextField,
  Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Tables from '../../../components/Tables';
import PageTitleWrapper from '../../../components/PageTitleWrapper';
import PageHeader from '../../../components/pageHeader';
import NoDataFound from '../../../components/NoDataFound';
import CommonDialog from '../../../utils/commenModel';
import { PageIcons } from 'src/assets/icons';
import AddStaff, { StaffFormValues } from './components/addstaff';
import { useTranslation } from 'react-i18next';
import { render } from 'react-dom';
import PageButton from 'src/components/PageButton';
import AppChip from 'src/components/pageStatusLable/AppChip';

const AdminStaff = () => {
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [openAdd, setOpenAdd] = useState(false);
  const [selectedRow, setSelectedRow] = useState<StaffFormValues | null>(null);
  const { t } = useTranslation();
  const [staffList, setStaffList] = useState<StaffFormValues[]>([]);

  /* -------------------- FILTER -------------------- */
  const filteredData = useMemo(() => {
    return staffList.filter(
      (item) =>
        `${item.firstName} ${item.lastName}`
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        item.email.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, staffList]);

  /* -------------------- HANDLERS -------------------- */
  const handleDeleteConfirm = () => {
    setStaffList((prev) => prev.filter((s) => s.id !== selectedRow?.id));
    setOpenDelete(false);
  };

  const handleSave = (data: StaffFormValues) => {
    if (data.id) {
      setStaffList((prev) => prev.map((s) => (s.id === data.id ? data : s)));
    } else {
      setStaffList((prev) => [...prev, { ...data, id: Date.now() }]);
    }
  };

  /* -------------------- TABLE COLUMNS -------------------- */
  const columns = [
    {
      key: 'name',
      label: t('Name'),
      render: (row: StaffFormValues) => `${row.firstName} ${row.lastName}`
    },
    { key: 'email', label: t('Email') },
    { key: 'mobile', label: t('Mobile') },
    { key: 'status', label: t('Status'),
      render:(row: any)=>(
             <PageButton variant="text" 
            //  onClick={() => handleStatusClick(row)}
             >
                  <AppChip
                    label={row.status ? t('Active') : t('Inactive')}
                    variantType={row.status ? 'success' : 'error'}
                  />
                </PageButton>
      )
     },
    {
      key: 'idType',
      label: t('ID Type'),
      render: (row: any) => (row.idType === 'Iqama' ? 'Iqama' : 'National ID')
    },

    {
      key: 'action',
      label: t('Actions'),
      render: (row: StaffFormValues) => (
        <>
          <Tooltip title="Edit">
            <IconButton
              onClick={() => {
                setSelectedRow(row);
                setOpenAdd(true);
              }}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              color="error"
              onClick={() => {
                setSelectedRow(row);
                setOpenDelete(true);
              }}
            >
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
        <Container maxWidth="xl">
          <Grid container alignItems="center" spacing={2}>
            <Grid item xs={12} md={4}>
              <PageHeader title={t('Admin Staff')} />
            </Grid>

            <Grid item xs={12} md={8}>
              <Stack
                direction={{ xs: 'column', md: 'row' }}
                spacing={2}
                justifyContent="flex-end"
              >
                <PageHeader
                  title=""
                  buttonLabel={t('Add Staff')}
                  startIcon={<PageIcons.Add />}
                  onButtonClick={() => {
                    setSelectedRow(null);
                    setOpenAdd(true);
                  }}
                />
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </PageTitleWrapper>

      <Container maxWidth="xl">
        <Card sx={{ minHeight: 500 }}>
          {filteredData.length === 0 ? (
            <Box display="flex" justifyContent="center" p={5}>
              <NoDataFound />
            </Box>
          ) : (
            <Tables
              columns={columns}
              data={filteredData}
              total={filteredData.length}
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

      {/* DELETE DIALOG */}
      <CommonDialog
        open={openDelete}
        onClose={() => setOpenDelete(false)}
        title={t('Delete Staff?')}
        content={`${selectedRow?.firstName} ${selectedRow?.lastName}`}
        onConfirm={handleDeleteConfirm}
        confirmText={t('Confirm')}
        cancelText={t('Cancel')}
      />

      {/* ADD / EDIT DIALOG */}
      <AddStaff
        open={openAdd}
        onCancel={() => setOpenAdd(false)}
        updateData={selectedRow}
        onSave={handleSave}
      />
    </>
  );
};

export default AdminStaff;
