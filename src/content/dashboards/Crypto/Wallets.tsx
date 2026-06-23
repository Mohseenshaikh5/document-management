import {
  Button,
  Card,
  Grid,
  Box,
  CardContent,
  Typography,
  Avatar,
  alpha,
  styled  
} from '@mui/material';
import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
import FolderTwoToneIcon from '@mui/icons-material/FolderTwoTone';
import DescriptionTwoToneIcon from '@mui/icons-material/DescriptionTwoTone';
import CloudUploadTwoToneIcon from '@mui/icons-material/CloudUploadTwoTone'
import AssignmentIndTwoToneIcon from '@mui/icons-material/AssignmentIndTwoTone';
import { useTranslation } from "react-i18next";


// Keeping your original styled components
const AvatarWrapper = styled(Avatar)(
  ({ theme }) => `
    margin: ${theme.spacing(2, 0, 1, -0.5)};
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: ${theme.spacing(1)};
    padding: ${theme.spacing(0.5)};
    border-radius: 60px;
    height: ${theme.spacing(5.5)};
    width: ${theme.spacing(5.5)};
    font-size: ${theme.typography.pxToRem(50)};
    background: ${
      theme.palette.mode === 'dark'
        ? theme.colors.alpha.trueWhite[30]
        : alpha(theme.colors.alpha.black[100], 0.07)
    };
  
    .MuiSvgIcon-root {
      width: ${theme.spacing(3)};
      height: ${theme.spacing(3)};
    }
`
);


function LegalStats( {data}:any) {
  const { t } = useTranslation();
 const stats = [
  {
    title: t('Total Documents'),
    value: data?.totalDocuments || 2450,
    icon: <DescriptionTwoToneIcon color="primary" />,
    label: t('Files')
  },
  {
    title: t('Total Folders'),
    value: data?.totalFolders || 125,
    icon: <FolderTwoToneIcon color="warning" />,
    label: t('Categories')
  },
  {
    title: t('Recent Uploads'),
    value: data?.recentUploads || 48,
    icon: <CloudUploadTwoToneIcon color="success" />,
    label: t('Last 7 Days')
  }
];
  return (
    <>
      <Grid container spacing={3} mt={1}>
        {stats.map((stat, index) => (
          <Grid key={index} xs={12} sm={6} md={3} item>
            <Card sx={{ px: 1 }}>
              <CardContent>
                <AvatarWrapper>
                  {stat.icon}
                </AvatarWrapper>
                <Typography variant="h5" noWrap>
                  {stat.title}
                </Typography>
                <Typography variant="subtitle1" noWrap>
                  {stat.label}
                </Typography>
                <Box sx={{ pt: 3 }}>
                  <Typography variant="h3" gutterBottom noWrap>
                    {stat.value}
                  </Typography>
          
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default LegalStats;