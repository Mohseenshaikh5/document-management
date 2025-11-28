// import React, { useState } from 'react';
// import { ThemeProvider } from '@mui/material';
// import { themeCreator } from './base';
// import { StylesProvider } from '@mui/styles';

// export const ThemeContext = React.createContext(
//   (themeName: string): void => {}
// );

// const ThemeProviderWrapper: React.FC = (props) => {
//   const curThemeName = localStorage.getItem('appTheme') || 'PureLightTheme';
//   const [themeName, _setThemeName] = useState(curThemeName);
//   const theme = themeCreator(themeName);
//   const setThemeName = (themeName: string): void => {
//     localStorage.setItem('appTheme', themeName);
//     _setThemeName(themeName);
//   };

//   return (
//     <StylesProvider injectFirst>
//       <ThemeContext.Provider value={setThemeName}>
//         <ThemeProvider theme={theme}>{props.children}</ThemeProvider>
//       </ThemeContext.Provider>
//     </StylesProvider>
//   );
// };

// export default ThemeProviderWrapper;

import React from "react";
import { useSelector } from "react-redux";
import { ThemeProvider } from "@mui/material";
import { themeCreator } from "./base";
import { RootState } from "../reduxServer/store";

const ThemeProviderWrapper = ({ children }) => {
  const mode = useSelector((state: RootState) => state.theme.mode);

  const theme = themeCreator(
    mode === "light" ? "PureLightTheme" : "PureDarkTheme"
  );

  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default ThemeProviderWrapper;

