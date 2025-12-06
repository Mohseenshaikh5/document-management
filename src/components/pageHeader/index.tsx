import { Grid, Typography, Button, Box } from "@mui/material";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  buttonLabel,
  onButtonClick
}) => {
  return (
    <Grid
      container
      alignItems="center"
      justifyContent="space-between"
    //   sx={{ mb: 2 }}
    >
      {/* LEFT SIDE — Title + Subtitle */}
      <Grid item>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            {title.toLocaleUpperCase()}
          </Typography>

          {subtitle && (
            <Typography variant="subtitle2" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </Box>
      </Grid>

      {/* RIGHT SIDE — Button */}
      <Grid item>
        {buttonLabel && (
          <Button variant="contained" onClick={onButtonClick}>
            {buttonLabel}
          </Button>
        )}
      </Grid>
    </Grid>
  );
};

export default PageHeader;
