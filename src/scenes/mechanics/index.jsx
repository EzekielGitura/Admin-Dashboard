import { Box, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Header from "../../components/Header";
import { getDataGridStyles } from "../../components/dataGridStyles";
import { mechanicJobs, formatCurrency } from "../../data/sprintCareData";
import { tokens } from "../../theme";
import { searchRecords } from "../../utils/search";

const Mechanics = ({ searchQuery = "" }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const rows = searchRecords(mechanicJobs, searchQuery);
  const columns = [
    { field: "date", headerName: "Date", flex: 0.8 },
    {
      field: "plateNumber",
      headerName: "Plate Number",
      flex: 0.8,
      cellClassName: "name-column--cell",
    },
    { field: "ownerName", headerName: "Owner", flex: 1 },
    { field: "service", headerName: "Work Done", flex: 1.4 },
    { field: "mechanic", headerName: "Mechanic", flex: 1 },
    {
      field: "amount",
      headerName: "Charged",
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
        title="MECHANICS"
        subtitle="Track services done, plate numbers, charges, and responsible mechanics"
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

export default Mechanics;
