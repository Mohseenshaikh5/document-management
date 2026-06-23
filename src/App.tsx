import { useRoutes,RouteObject } from 'react-router-dom';
import { useState } from 'react';
import router from 'src/router';
import AdapterDateFns from '@mui/lab/AdapterDateFns';
import LocalizationProvider from '@mui/lab/LocalizationProvider';
import { CssBaseline } from '@mui/material';
import ThemeProvider from './theme/ThemeProvider';
import { ToastContainer } from 'react-toastify';
import { useTheme } from "@mui/material";




function App() {
  const content = useRoutes(router as unknown as RouteObject[]);
  const theme = useTheme();


  return (
    <>
    <div style={{backgroundColor:'#F8FAFC'}}>

    
    <ThemeProvider>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <CssBaseline />
        {content}
      </LocalizationProvider>
    </ThemeProvider>
    </div>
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
  
    </>
  );
}
export default App;
