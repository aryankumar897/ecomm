"use client";

import { Box, Typography, IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

const KycTableMobileCards = ({
  data = [],
  styles,
  onDelete,
  onEdit,
}) => {
  return (
    <Box sx={styles.cardList}>



    
      


      {data.length === 0 && (
        <Typography align="center">
          No KYC found
        </Typography>
      )}
    </Box>
  );
};

export default KycTableMobileCards;