import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Divider,
  Stack,
  IconButton
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

interface DualLanguageItem {
  id: number | string;
  title: string;
  Sub_title:string;
  content: string;
  Sub_content: string;
}

interface Props {
  items: DualLanguageItem[];
  onEdit?: (item: DualLanguageItem) => void;
  onDelete?: (item: DualLanguageItem) => void;
}

const Accordions: React.FC<Props> = ({ items, onEdit, onDelete }  ) => {
  return (
    <Box sx={{ width: "100%" }}>
      {items.map((item) => (
        <>
        <Accordion key={item.id}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>

            <Typography sx={{ fontWeight: "bold" }}>
              {item.title}  {item.Sub_title}
            </Typography>
                          <Stack direction="row" spacing={1}>
                {onEdit && (
                  <IconButton size="small" color="primary" onClick={(e) => { e.stopPropagation(); onEdit(item); }}>
                    <EditIcon />
                  </IconButton>
                )}
                {onDelete && (
                  <IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); onDelete(item); }}>
                    <DeleteIcon />
                  </IconButton>
                )}
              </Stack>
</Box>
          </AccordionSummary>

          <AccordionDetails>

            {/* English Content */}
            <Typography sx={{ mb: 2 }}>{item.content}</Typography>

            {/* <Divider sx={{ my: 2 }} /> */}

            {/* Arabic Content */}
            <Typography >
              {item.Sub_content}
            </Typography>

          </AccordionDetails>
        </Accordion>
        <Divider/>
        </>
      ))}
    </Box>
  );
};

export default Accordions;
