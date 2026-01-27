import { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  IconButton,
  Grid,
  Skeleton,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AppChip from "src/components/pageStatusLable/AppChip";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface BannerCardProps {
  image: string;
  title: string;
  status?: string;
  link: string;
  openModel: () => void;
  openEditeModel: () => void;
  id: number;
}

const IMAGE_HEIGHT = 220;

const BannerCard = ({
  image,
  title,
  status = "ACTIVE",
  link,
  openModel,
  openEditeModel,
  id
}: BannerCardProps) => {
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <Card
      sx={{
        borderRadius: 1,
        boxShadow: 4,
        overflow: "hidden",
        transition: "0.3s",
        "&:hover": { transform: "translateY(-4px)" },
      }}
      
    >
      {/* IMAGE */}
      <Box sx={{ position: "relative", height: IMAGE_HEIGHT }}>
        {/* Loader */}
        {!loaded && (
          <Skeleton
            variant="rectangular"
            width="100%"
            height={IMAGE_HEIGHT}
            animation="wave"
          />
        )}

        {/* Image */}
        <CardMedia
          component="img"
          image={image}
          alt={title}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          sx={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: loaded ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />

        <AppChip
          label={t(status)}
          variantType={status === "ACTIVE" ? "success" : "error"}
          size="small"
          sx={{
            position: "absolute",
              
            top: 12,
            right: 12,
            fontWeight: 600,
            zIndex: 1,
          }}
        />
      </Box>

      {/* CONTENT */}
      <CardContent>
        <Typography fontWeight={700}>{title}</Typography>

        {/* ACTIONS */}
        <Grid container justifyContent="flex-end" spacing={1} sx={{ mt: 1 }}>
          <Grid item>
            <IconButton size="small" onClick={() => navigate(`/Page/AdDetails/${id}`)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Grid>

          <Grid item>
            <IconButton size="small">
              <EditIcon fontSize="small" onClick={openEditeModel} />
            </IconButton>
          </Grid>

          <Grid item>
            <IconButton size="small" color="error" onClick={openModel}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default BannerCard;
