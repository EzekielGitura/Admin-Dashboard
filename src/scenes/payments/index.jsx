import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Header from "../../components/Header";
import { getDataGridStyles } from "../../components/dataGridStyles";
import { formatCurrency, payments } from "../../data/sprintCareData";
import { tokens } from "../../theme";
import { searchRecords } from "../../utils/search";

const Payments = ({ searchQuery = "" }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const rows = searchRecords(payments, searchQuery);
  const columns = [
    { field: "date", headerName: "Date", flex: 0.7 },
    {
      field: "department",
      headerName: "Department",
      flex: 0.9,
      cellClassName: "name-column--cell",
    },
    { field: "plateNumber", headerName: "Plate Number", flex: 0.8 },
    { field: "customerName", headerName: "Customer", flex: 1 },
    { field: "description", headerName: "Work / Sale", flex: 1.4 },
    { field: "staff", headerName: "Staff", flex: 1 },
    {
      field: "amount",
      headerName: "Revenue",
      flex: 0.8,
      renderCell: ({ row }) => (
        <Typography color={colors.grey[100]} fontWeight="700">
          {formatCurrency(row.amount)}
        </Typography>
      ),
    },
    {
      field: "profit",
      headerName: "Profit",
      flex: 0.8,
      valueGetter: ({ row }) => row.amount - row.cost,
      renderCell: ({ row }) => formatCurrency(row.amount - row.cost),
    },
    { field: "status", headerName: "Status", flex: 0.7 },
  ];

  return (
    <Box m="20px">
      <Header
        title="PAYMENTS"
        subtitle="Unified revenue ledger for mechanics, car wash, parking, and parts store"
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

export default Payments;
