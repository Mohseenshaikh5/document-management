import { Grid, Box } from "@mui/material";
import PageButton from "../../components/PageButton/index";
import PageTypography from "../../components/PageTypography/PageTypography";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
  startIcon?: React.ReactNode;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  buttonLabel,
  startIcon,
  onButtonClick,
}) => {
  return (
    <Grid
      container
      alignItems="center"
      justifyContent="space-between"
    >
      <Grid item>
        <Box>
          <PageTypography variant="h4" fontWeight="bold">
            {title.toLocaleUpperCase()}
          </PageTypography>

          {subtitle && (
            <PageTypography variant="subtitle2" color="text.secondary">
              {subtitle}
            </PageTypography>
          )}
        </Box>
      </Grid>

      <Grid item>
        {buttonLabel && (
          <PageButton variant="contained" onClick={onButtonClick} startIcon={startIcon}>
            {buttonLabel}
          </PageButton>
        )}
      </Grid>
    </Grid>
  );
};

export default PageHeader;
