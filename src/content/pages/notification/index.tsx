import {
  Box,
  Card,
  Container,
  Typography,
  IconButton,
  Tooltip,
  DialogTitle,
  Dialog,
  DialogContent,
  Grid,
  DialogActions,
  TextField
} from '@mui/material';

import PageTitleWrapper from '../../../components/PageTitleWrapper';
import PageHeader from '../../../components/pageHeader';
import Footer from '../../../components/Footer';
import Loader from '../../../components/Loader';
import NoDataFound from '../../../components/NoDataFound';
import Tables from '../../../components/Tables';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

import { useMemo, useRef, useState } from 'react';
import PageTypography from 'src/components/PageTypography/PageTypography';
import PageButton from 'src/components/PageButton/index';
import FormInput from 'src/components/FormFields/FormFields';
import NewNotificationDialog from './component/notificationAdd';
import { useDeleteNotificationMutation, useGetNotificationsQuery } from 'src/reduxServer/services/notifications';
import { formatDMY } from 'src/utils/help';
import CommonDialog from 'src/utils/commenModel';
import { showToast } from 'src/utils/toastfy';
import { useTranslation } from 'react-i18next';

/* ---------- Static Data ---------- */




const NotificationsPage = () => {
  
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const [openDialog, setOpenDialog] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const delete_Id = useRef(null);
  const { t } = useTranslation();
  const {data:notifications,isLoading}=useGetNotificationsQuery({
    page: page + 1,
    limit: limit
  })
  const [deleteData,] = useDeleteNotificationMutation();



const notificationsData = notifications?.results|| [];
 const totalCount = notifications?.count ?? 0;

const fetchData = useMemo(() => {
    return notificationsData?.map((item: any) => ({
      id: item?.id,
      title_en: item?.title_en,
      title_ar: item?.title_ar,
      description_en: item?.description_en?.slice(0, 100) + (item?.description_en?.length > 50 ? '...' : ''),
      description_ar: item?.description_ar?.slice(0, 100) + (item?.description_ar?.length > 50 ? '...' : ''),
      date:formatDMY(item?.created_at)
    }));
  }, [notificationsData]);

  // const paginatedData = fetchData.slice(page * limit, page * limit + limit);

  const handleEdit = (row: any) => {
    setOpenDialog(true);
    console.log('Edit:', row);
  };

  const handleDeleteClick = (row: any) => {
    console.log('Delete:', row);
    delete_Id.current = row.id;
     setOpenDelete(true);
  };

  const handleCloseDialog = () => {
    setOpenDelete(false)
  };


 const onDeleteConfirm = async () => {
  if (!delete_Id.current) {
    showToast("error", "Invalid notification id");
    return;
  }

  try {
    await deleteData(delete_Id.current).unwrap();

    showToast("success", "Notification deleted successfully");

    handleCloseDialog();
  } catch (error: any) {
    console.error("Delete error:", error);
    showToast(
      "error",
      error?.data?.message || error?.data?.detail || "Delete failed"
    );
  }
};


  /* ---------- Table Columns ---------- */
const columns = [
  { key: 'title_en', label: 'Title (EN)' },
  { key: 'title_ar', label: 'Title (AR)' },
  { key: 'description_en', label: 'Description (EN)' },
  { key: 'description_ar', label: 'Description (AR)' },
  { key: 'date', label: 'Date' },
  { key: 'action', label: 'Action', render: (row: any) => (
<>

                  <Tooltip title="Delete">
                    <IconButton
                      color="error"
                      onClick={() => handleDeleteClick(row)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </>)}
];

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          title={t('Notifications List')}
          buttonLabel={t('Add Notifications')}
          startIcon={<AddIcon />}
          onButtonClick={() => setOpenDialog(true)}
        />
      </PageTitleWrapper>
      <Container maxWidth="xl">
        <Card sx={{ minHeight: 500 }}>
          {isLoading ? (
            <Loader />
          ) : notificationsData.length === 0 ? (
            <Box display="flex" justifyContent="center" p={5}>
              <NoDataFound />
            </Box>
          ) : (
             <Tables
              columns={columns}
              data={fetchData}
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

        <Footer />
      </Container>
<NewNotificationDialog openDialog={openDialog} setOpenDialog={setOpenDialog} />
<CommonDialog open={openDelete} onClose={handleCloseDialog} title="Want to delete this notification?"
confirmText="Delete"
onConfirm={onDeleteConfirm}
/>
    </>
  );
};

export default NotificationsPage;
