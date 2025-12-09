import React from "react";
import { Box, Pagination, Select, MenuItem, Typography } from "@mui/material";

interface ReusablePaginationProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onLimitChange?: (limit: number) => void;
  limitOptions?: number[];
}

const ReusablePagination: React.FC<ReusablePaginationProps> = ({
  page,
  limit,
  total,
  onPageChange,
  onLimitChange,
  limitOptions = [5, 10, 20, 50]
}) => {
  
  const totalPages = Math.ceil(total / limit);

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      mt={2}
    >
      {/* Rows Per Page */}
      {onLimitChange && (
        <Box display="flex" alignItems="center">
          <Typography mr={1}>Rows per page:</Typography>
          <Select
            size="small"
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
          >
            {limitOptions.map((opt) => (
              <MenuItem key={opt} value={opt}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </Box>
      )}

      {/* Pagination */}
      <Pagination
        count={totalPages}
        page={page}
        onChange={(e, value) => onPageChange(value)}
        color="primary"
        shape="rounded"
      />
    </Box>
  );
};

export default ReusablePagination;
