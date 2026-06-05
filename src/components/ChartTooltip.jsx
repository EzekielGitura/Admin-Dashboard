import { Box, Typography } from "@mui/material";
import { formatCurrency } from "../data/sprintCareData";

const ChartTooltip = ({ color, title, subtitle, value }) => (
  <Box
    sx={{
      minWidth: 150,
      border: "1px solid rgba(255, 255, 255, 0.14)",
      borderLeft: `5px solid ${color || "#d71920"}`,
      backgroundColor: "#050505",
      boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
      color: "#ffffff",
      px: 1.5,
      py: 1,
    }}
  >
    <Typography sx={{ color: "#ffffff", fontSize: 13, fontWeight: 800 }}>
      {title}
    </Typography>
    {subtitle && (
      <Typography sx={{ color: "#d9d9d9", fontSize: 12, mt: 0.4 }}>
        {subtitle}
      </Typography>
    )}
    <Typography sx={{ color: "#ffffff", fontSize: 14, fontWeight: 800, mt: 0.6 }}>
      {formatCurrency(value)}
    </Typography>
  </Box>
);

export default ChartTooltip;
