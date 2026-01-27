// import {
//   Box,
//   Card,
//   Typography,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   IconButton,
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Chip,
//   Grid
// } from '@mui/material';

// import PageTitleWrapper from '../../../components/PageTitleWrapper';
// import PageHeader from '../../../components/pageHeader';

// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import AddIcon from '@mui/icons-material/Add';

// import { useState } from 'react';
// import PageButton from 'src/components/PageButton/index';

// const notifications = [
//   {
//     id: 1,
//     title: 'System Maintenance',
//     description: 'System will be down tonight',
//     link: 'https://example.com',
//     city: 'New York',
//     date: '2024-01-10'
//   },
//   {
//     id: 2,
//     title: 'New Feature',
//     description: 'Dashboard update released',
//     link: 'https://example.com',
//     city: 'Chicago',
//     date: '2024-01-08'
//   },
//   {
//     id: 3,
//     title: 'Policy Update',
//     description: 'Privacy policy updated',
//     link: 'https://example.com',
//     city: 'Houston',
//     date: '2024-01-05'
//   }

// ];

// const NotificationsPage = () => {
//   const [openDialog, setOpenDialog] = useState(false);

//   return (
//     <PageTitleWrapper>
//               <PageHeader
//           title="Notifications List "
//           buttonLabel={"Add Notifications"}
//           startIcon={<AddIcon />}
//            onButtonClick={() => {}}

//         />

//       <Card sx={{ borderRadius: 2, p: 2 }}>
//         <TableContainer>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell>
//                   <b>Title</b>
//                 </TableCell>
//                 <TableCell>
//                   <b>Description</b>
//                 </TableCell>
//                 <TableCell>
//                   <b>Action Link</b>
//                 </TableCell>
//                 <TableCell>
//                   <b>City</b>
//                 </TableCell>
//                 <TableCell>
//                   <b>Date</b>
//                 </TableCell>
//                 <TableCell align="right">
//                   <b>Actions</b>
//                 </TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {notifications.map((row) => (
//                 <TableRow key={row.id} hover>
//                   <TableCell>
//                     <b>{row.title}</b>
//                   </TableCell>
//                   <TableCell>{row.description}</TableCell>
//                   <TableCell>{row.link}</TableCell>
//                   <TableCell>{row.city}</TableCell>
//                   <TableCell>{row.date}</TableCell>
//                   <TableCell align="right">
//                     <IconButton size="small" color="primary">
//                       <EditIcon fontSize="small" />
//                     </IconButton>
//                     <IconButton size="small" color="error">
//                       <DeleteIcon fontSize="small" />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       </Card>

//       <Dialog
//         open={openDialog}
//         onClose={() => setOpenDialog(false)}
//         maxWidth="sm"
//         fullWidth
//         PaperProps={{ sx: { borderRadius: 1 } }}
//       >
//         <DialogTitle>
//           <Typography fontWeight={700}>New Notification</Typography>
//         </DialogTitle>

//         <DialogContent dividers>
//           <Grid container spacing={2}>
//             <Grid item xs={12}>
//               <TextField label="Title (EN)" fullWidth />
//             </Grid>

//             <Grid item xs={12}>
//               <TextField label="Title (AR)" fullWidth />
//             </Grid>

//             <Grid item xs={12}>
//               <TextField
//                 label="Description (EN)"
//                 multiline
//                 rows={3}
//                 fullWidth
//               />
//             </Grid>

//             <Grid item xs={12}>
//               <TextField label="Action Link" fullWidth />
//             </Grid>
//           </Grid>
//         </DialogContent>

//         <DialogActions sx={{ p: 2 }}>
//           <Button variant="outlined">Preview</Button>
//           <Button variant="contained">Send</Button>
//         </DialogActions>
//       </Dialog>
//     </PageTitleWrapper>
//   );
// };

// export default NotificationsPage;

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

import { useState } from 'react';
import PageTypography from 'src/components/PageTypography/PageTypography';
import PageButton from 'src/components/PageButton/index';
import FormInput from 'src/components/FormFields/FormFields';
import { useTranslation } from 'react-i18next';

/* ---------- Static Data ---------- */
const notifications = [
  {
    id: 1,
    title: 'System Maintenance',
    description: 'System will be down tonight',
    link: 'https://example.com',
    city: 'New York',
    date: '2024-01-10'
  },
  {
    id: 2,
    title: 'New Feature',
    description: 'Dashboard update released',
    link: 'https://example.com',
    city: 'Chicago',
    date: '2024-01-08'
  },
  {
    id: 3,
    title: 'Policy Update',
    description: 'Privacy policy updated',
    link: 'https://example.com',
    city: 'Houston',
    date: '2024-01-05'
  },
  {
    id: 4,
    title: 'System Maintenance',
    description: 'System will be down tonight',
    link: 'https://example.com',
    city: 'New York',
    date: '2024-01-10'
  },
  {
    id: 5,
    title: 'New Feature',
    description: 'Dashboard update released',
    link: 'https://example.com',
    city: 'Chicago',
    date: '2024-01-08'
  },
  {
    id: 6,
    title: 'Policy Update',
    description: 'Privacy policy updated',
    link: 'https://example.com',
    city: 'Houston',
    date: '2024-01-05'
  }
];

/* ---------- Table Columns ---------- */
const NotificationsPage = () => {
  const { t } = useTranslation();
  const columns = [
    { key: 'title', label: t('Title') },
    { key: 'description', label: t('Description') },
    { key: 'link', label: t('Action Link') },
    { key: 'city', label: t('City') },
    { key: 'date', label: t('Date') },
    {
      key: 'action',
      label: t('Actions'),
      render: (row: any) => (
        <>
          <Tooltip title={t('Edit')}>
            <IconButton onClick={() => handleEdit(row)}>
              <EditIcon />
            </IconButton>
          </Tooltip>

          <Tooltip title={t('Delete')}>
            <IconButton color="error" onClick={() => handleDeleteClick(row)}>
              <DeleteIcon />
            </IconButton>
          </Tooltip>
        </>
      )
    }
  ];
  const [isLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(5);
  const [openDialog, setOpenDialog] = useState(false);
  const paginatedData = notifications.slice(page * limit, page * limit + limit);

  const handleEdit = (row: any) => {
    setOpenDialog(true);
    console.log('Edit:', row);
  };

  const handleDeleteClick = (row: any) => {
    console.log('Delete:', row);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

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
          ) : notifications.length === 0 ? (
            <Box display="flex" justifyContent="center" p={5}>
              <NoDataFound />
            </Box>
          ) : (
            <Tables
              columns={columns}
              data={paginatedData}
              total={notifications.length}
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

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { borderRadius: 1 } }}
      >
        <DialogTitle>
          <Typography fontWeight={700}>{t('New Notification')}</Typography>
        </DialogTitle>

        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField label={t('Title (EN)')} fullWidth />
            </Grid>

            <Grid item xs={12}>
              <TextField label={t('Title (AR)')} fullWidth />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label={t('Description (EN)')}
                multiline
                rows={3}
                fullWidth
              />
            </Grid>

            <Grid item xs={12}>
              <TextField label={t('Action Link')} fullWidth />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <PageButton variant="outlined" onClick={handleCloseDialog}>
            {t('Cancel')}
          </PageButton>
          <PageButton variant="contained">{t('Add')}</PageButton>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default NotificationsPage;
