import { useRoutes, RouteObject } from 'react-router-dom';
import { useState } from 'react';
import router from 'src/router';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import { CssBaseline } from '@mui/material';
import ThemeProvider from './theme/ThemeProvider';
import { ToastContainer } from 'react-toastify';
import { useTheme } from "@mui/material";
import ChatLauncher from 'src/content/pages/adminChat/ChatFloatingButton';
import AdminChatDrawer from 'src/content/pages/adminChat/ChatWidget';
import AdminUserListDrawer from 'src/content/pages/adminChat/AdminUserListDrawer';




function App() {
  const content = useRoutes(router as unknown as RouteObject[]);
  const theme = useTheme();
  // const [openChat, setOpenChat] = useState(false);
  // const [userDrawerOpen, setUserDrawerOpen] = useState(false);
  // const [chatOpen, setChatOpen] = useState(false);
  // const [selectedUser, setSelectedUser] = useState<any>(null);

  // const onhandleClose = () => {
  //   setUserDrawerOpen(false)
  // }

  return (
    <>
      <ThemeProvider>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <CssBaseline />
          {content}
        </LocalizationProvider>
      </ThemeProvider>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={theme.palette.mode}
      />
      {/* {
      !userDrawerOpen && <ChatLauncher onClick={() => setUserDrawerOpen(true)} />
    }
   

      <AdminUserListDrawer
        open={userDrawerOpen}
        onClose={onhandleClose}
        onSelectUser={(id, name) => {
          setSelectedUser({ id, name });
          setChatOpen(true);
        }}
      />

      {selectedUser && (
        <AdminChatDrawer
          open={chatOpen}
          onClose={() => setChatOpen(false)}
          userId={selectedUser.id}
          userName={selectedUser.name}
        />
      )} */}
    </>
  );
}
export default App;
