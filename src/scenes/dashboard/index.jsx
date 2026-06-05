import { Box, Button, IconButton, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import LocalCarWashOutlinedIcon from "@mui/icons-material/LocalCarWashOutlined";
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import Header from "../../components/Header";
import LineChart from "../../components/LineChart";
import BarChart from "../../components/BarChart";
import PieChart from "../../components/PieChart";
import StatBox from "../../components/StatBox";
import ProgressCircle from "../../components/ProgressCircle";
import {
  activeParkingCount,
  carWashJobs,
  departmentRevenue,
  formatCurrency,
  lowStockItems,
  payments,
  totalProfit,
  totalRevenue,
} from "../../data/sprintCareData";
import { searchRecords } from "../../utils/search";

const Dashboard = ({ searchQuery = "" }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const filteredPayments = searchRecords(payments, searchQuery);
  const recentPayments = filteredPayments.slice(0, 7);
  const marginProgress = totalRevenue ? totalProfit / totalRevenue : 0;
  const today = "2026-05-17";
  const todayRevenue = payments
    .filter((payment) => payment.date === today)
    .reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <Box m="20px">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="SPRINT CARE AUTO"
          subtitle="Garage operations, revenue, accountability, and stock control"
        />

        <Box>
          <Button
            sx={{
              backgroundColor: colors.redAccent[600],
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
            }}
          >
            <DownloadOutlinedIcon sx={{ mr: "10px" }} />
            Download Report
          </Button>
        </Box>
      </Box>

      <Box
        display="grid"
        gridTemplateColumns="repeat(12, 1fr)"
        gridAutoRows="140px"
        gap="20px"
      >
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={formatCurrency(todayRevenue)}
            subtitle="Today's Revenue"
            progress="0.74"
            increase="+18%"
            icon={
              <PointOfSaleIcon
                sx={{ color: colors.redAccent[400], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={`${carWashJobs.length}`}
            subtitle="Cars Washed"
            progress="0.58"
            increase="+12%"
            icon={
              <LocalCarWashOutlinedIcon
                sx={{ color: colors.redAccent[400], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={`${activeParkingCount}`}
            subtitle="Cars Parked"
            progress="0.25"
            increase="Live"
            icon={
              <LocalParkingOutlinedIcon
                sx={{ color: colors.redAccent[400], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title={`${lowStockItems.length}`}
            subtitle="Low Stock Items"
            progress="0.32"
            increase="Restock"
            icon={
              <Inventory2OutlinedIcon
                sx={{ color: colors.redAccent[400], fontSize: "26px" }}
              />
            }
          />
        </Box>

        <Box
          gridColumn="span 8"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
        >
          <Box
            mt="25px"
            p="0 30px"
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography variant="h5" fontWeight="600" color={colors.grey[100]}>
                Revenue Generated
              </Typography>
              <Typography
                variant="h3"
                fontWeight="bold"
                color={colors.grey[100]}
              >
                {formatCurrency(totalRevenue)}
              </Typography>
            </Box>
            <Box>
              <IconButton>
                <DownloadOutlinedIcon
                  sx={{ fontSize: "26px", color: colors.grey[100] }}
                />
              </IconButton>
            </Box>
          </Box>
          <Box height="250px" m="-20px 0 0 0">
            <LineChart isDashboard={true} />
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          overflow="auto"
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            borderBottom={`4px solid ${colors.primary[500]}`}
            p="15px"
          >
            <Typography color={colors.grey[100]} variant="h5" fontWeight="600">
              Recent Payments
            </Typography>
          </Box>
          {recentPayments.map((payment) => (
            <Box
              key={payment.id}
              display="grid"
              gridTemplateColumns="1fr auto"
              gap="10px"
              borderBottom={`4px solid ${colors.primary[500]}`}
              p="15px"
            >
              <Box>
                <Typography
                  color={colors.grey[100]}
                  variant="h5"
                  fontWeight="600"
                >
                  {payment.department}
                </Typography>
                <Typography color={colors.grey[100]}>
                  {payment.plateNumber} - {payment.description}
                </Typography>
                <Typography color={colors.grey[300]}>{payment.staff}</Typography>
              </Box>
              <Box textAlign="right">
                <Typography color={colors.grey[300]}>{payment.date}</Typography>
                <Box
                  backgroundColor={colors.redAccent[600]}
                  color={colors.grey[100]}
                  p="5px 10px"
                  borderRadius="4px"
                  mt="6px"
                >
                  {formatCurrency(payment.amount)}
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
          p="30px"
        >
          <Typography variant="h5" fontWeight="600">
            Profit Margin
          </Typography>
          <Box display="flex" flexDirection="column" alignItems="center" mt="25px">
            <ProgressCircle progress={marginProgress} size="125" />
            <Typography
              variant="h5"
              color={colors.grey[100]}
              sx={{ mt: "15px" }}
            >
              {formatCurrency(totalProfit)} estimated profit
            </Typography>
            <Typography>
              {Math.round(marginProgress * 100)}% margin from recorded costs
            </Typography>
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
        >
          <Typography
            variant="h5"
            fontWeight="600"
            sx={{ padding: "30px 30px 0 30px" }}
          >
            Department Income
          </Typography>
          <Box height="250px" mt="-20px">
            <BarChart isDashboard={true} />
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 3"
          backgroundColor={colors.primary[400]}
          padding="30px"
          overflow="hidden"
        >
          <Typography variant="h5" fontWeight="600" sx={{ marginBottom: "15px" }}>
            Revenue Split
          </Typography>
          <Box height="225px">
            <PieChart showLegend={false} />
          </Box>
          <Box
            display="grid"
            gap="8px"
            mt="12px"
            sx={{
              borderTop: `1px solid ${colors.primary[600]}`,
              pt: "12px",
            }}
          >
            {departmentRevenue.map((item) => (
              <Box
                key={item.department}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                color={colors.grey[100]}
              >
                <Typography variant="h5">{item.department}</Typography>
                <Typography variant="h5" color={colors.grey[100]} fontWeight="700">
                  {formatCurrency(item.revenue)}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;
