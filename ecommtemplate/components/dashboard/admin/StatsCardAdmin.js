// "use client";
// import { Box, Typography } from "@mui/material";
// import TrendingUpIcon from "@mui/icons-material/TrendingUp";

// export default function StatsCardAdmin({
//   title,
//   value,
//   icon,
//   color,
//   trend,
// }) {
//   return (
//     <Box
//       sx={{
//         p: 3,
//         borderRadius: "16px",
//         background: "#fff",
//         boxShadow: "0 10px 30px rgba(0,0,0,0.05)",
//         transition: "0.3s",

//         "&:hover": {
//           transform: "translateY(-5px)",
//         },
//       }}
//     >
//       <Box mb={2}>{icon}</Box>

//       <Typography fontSize="13px" color="#777">
//         {title}
//       </Typography>

//       <Typography fontSize="26px" fontWeight={700}>
//         {value}
//       </Typography>

//       <Box display="flex" alignItems="center" gap={1} mt={1}>
//         <TrendingUpIcon fontSize="small" />
//         <Typography fontSize="12px">{trend}</Typography>
//       </Box>
//     </Box>
//   );
// }





"use client";
import { Box, Typography, useTheme } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

export default function StatsCardAdmin({
  title,
  value,
  icon,
  trend,
}) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        p: 3,
        borderRadius: "16px",

        // ✅ IMPORTANT FIXES
        width: "100%",
        height: "100%",
        minHeight: 160,

        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",

        background: theme.palette.background.paper,
        color: theme.palette.text.primary,

        border: `1px solid ${theme.palette.divider}`,
        boxShadow: "0 10px 30px rgba(0,0,0,0.05)",

        transition: "all 0.3s ease",

        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        },
      }}
    >
      {/* TOP */}
      <Box>
        {/* ICON */}
        <Box mb={2}>{icon}</Box>

        {/* TITLE */}
        <Typography
          sx={{
            fontSize: "13px",
            color: theme.palette.text.secondary,
          }}
        >
          {title}
        </Typography>

        {/* VALUE */}
        <Typography
          sx={{
            fontSize: "26px",
            fontWeight: 700,
            mt: 0.5,
          }}
        >
          {value}
        </Typography>
      </Box>

      {/* BOTTOM */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1,
          mt: 2,
          color: "#16a34a",
          fontWeight: 600,
        }}
      >
        <TrendingUpIcon sx={{ fontSize: 16 }} />
        <Typography fontSize="12px">{trend}</Typography>
      </Box>
    </Box>
  );
}