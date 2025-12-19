import { Typography, Avatar, Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from "react-i18next";
import { getUserBasicDetails } from '../../../utils/session';


function PageHeader() {
  const { t } = useTranslation();
  const userData = getUserBasicDetails()


  const user = {
    name:`${t("welcome")} ${userData?.first_name} ${userData?.last_name}` as any,
    avatar: '/static/images/avatars/1.jpg'
  };
  const theme = useTheme();

  return (
    <Grid container alignItems="center">
      <Grid item>
        <Avatar
          sx={{
            mr: 2,
            width: theme.spacing(8),
            height: theme.spacing(8),
            ml:2
          }}
          variant="rounded"
          alt={user.name}
          src={user.avatar}
        />
      </Grid>
      <Grid item>
        <Typography variant="h3" component="h3" gutterBottom>
           {user.name}!
        </Typography>
        <Typography variant="subtitle2">
          {t("title") as any}
        </Typography>
      </Grid>
    </Grid>
  );
}

export default PageHeader;
