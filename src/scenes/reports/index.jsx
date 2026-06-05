import { Box, Typography, useTheme } from "@mui/material";
import Header from "../../components/Header";
import BarChart from "../../components/BarChart";
import LineChart from "../../components/LineChart";
import PieChart from "../../components/PieChart";
import {
  departmentRevenue,
  formatCurrency,
  totalProfit,
  totalRevenue,
} from "../../data/sprintCareData";
import { tokens } from "../../theme";

const Reports = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box m="20px">
      <Header
        title="REPORTS"
        subtitle="Income and profit visibility across Sprint Care Auto departments"
      />

      <Box
        display="grid"
        gridTemplateColumns="repeat(12, 1fr)"
        gridAutoRows="145px"
        gap="20px"
      >
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          p="24px"
        >
          <Typography variant="h5" color={colors.grey[300]}>
            Total Revenue
          </Typography>
          <Typography variant="h3" color={colors.grey[100]} fontWeight="700">
            {formatCurrency(totalRevenue)}
          </Typography>
        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          p="24px"
        >
          <Typography variant="h5" color={colors.grey[300]}>
            Estimated Profit
          </Typography>
          <Typography variant="h3" color={colors.grey[100]} fontWeight="700">
            {formatCurrency(totalProfit)}
          </Typography>
        </Box>
        {departmentRevenue.slice(0, 2).map((item) => (
          <Box
            key={item.department}
            gridColumn="span 3"
            backgroundColor={colors.primary[400]}
            p="24px"
          >
            <Typography variant="h5" color={colors.grey[300]}>
              {item.department}
            </Typography>
            <Typography variant="h3" color={colors.grey[100]} fontWeight="700">
              {formatCurrency(item.revenue)}
            </Typography>
          </Box>
        ))}

        <Box
          gridColumn="span 8"
          gridRow="span 3"
          backgroundColor={colors.primary[400]}
          p="20px"
        >
          <Typography variant="h5" fontWeight="600">
            Monthly Department Revenue
          </Typography>
          <Box height="370px">
            <LineChart xLegend="month" yLegend="KES revenue" />
          </Box>
        </Box>

        <Box
          gridColumn="span 4"
          gridRow="span 3"
          backgroundColor={colors.primary[400]}
          p="20px"
        >
          <Typography variant="h5" fontWeight="600">
            Revenue Split
          </Typography>
          <Box height="370px">
            <PieChart showArcLinkLabels={false} />
          </Box>
        </Box>

        <Box
          gridColumn="span 12"
          gridRow="span 3"
          backgroundColor={colors.primary[400]}
          p="20px"
        >
          <Typography variant="h5" fontWeight="600">
            Department Collections by Month
          </Typography>
          <Box height="370px">
            <BarChart xLegend="month" yLegend="KES collected" />
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Reports;
