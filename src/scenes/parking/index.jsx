import { Box, Chip, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Header from "../../components/Header";
import { getDataGridStyles } from "../../components/dataGridStyles";
import {
  enrichedParkingSessions,
  formatCurrency,
} from "../../data/sprintCareData";
import { tokens } from "../../theme";
import { searchRecords } from "../../utils/search";

const formatTime = (value) => {
  if (!value) return "Active";
  return new Intl.DateTimeFormat("en-KE", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
};

const Parking = ({ searchQuery = "" }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const rows = searchRecords(enrichedParkingSessions, searchQuery);
  const columns = [
    {
      field: "plateNumber",
      headerName: "Plate Number",
      flex: 0.8,
      cellClassName: "name-column--cell",
    },
    { field: "ownerName", headerName: "Owner", flex: 1 },
    { field: "phone", headerName: "Phone", flex: 1 },
    { field: "vehicleType", headerName: "Type", flex: 0.7 },
    {
      field: "timeIn",
      headerName: "Time In",
      flex: 1.2,
      renderCell: ({ row }) => formatTime(row.timeIn),
    },
    {
      field: "timeOut",
      headerName: "Time Out",
      flex: 1.2,
      renderCell: ({ row }) => formatTime(row.timeOut),
    },
    { field: "billableHours", headerName: "Hours", flex: 0.5 },
    {
      field: "rate",
      headerName: "Rate/Hr",
      flex: 0.7,
      renderCell: ({ row }) => formatCurrency(row.rate),
    },
    {
      field: "amount",
      headerName: "Charge",
      flex: 0.8,
      renderCell: ({ row }) => (
        <Typography color={colors.grey[100]} fontWeight="700">
          {formatCurrency(row.amount)}
        </Typography>
      ),
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.8,
      renderCell: ({ row }) => (
        <Chip
          label={row.status}
          size="small"
          sx={{
            backgroundColor:
              row.status === "Parked"
                ? colors.redAccent[500]
                : colors.blueAccent[700],
            color: colors.grey[100],
            fontWeight: 700,
          }}
        />
      ),
    },
  ];

  return (
    <Box m="20px">
      <Header
        title="PARKING"
        subtitle="Track plate numbers, owner details, time in/out, billable hours, and parking fees"
      />
      <Box m="40px 0 0 0" height="75vh" sx={getDataGridStyles(colors)}>
        <DataGrid
          rows={rows}
          columns={columns}
          components={{ Toolbar: GridToolbar }}
        />
      </Box>
    </Box>
  );
};

export default Parking;
