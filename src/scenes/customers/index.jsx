import { Box, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Header from "../../components/Header";
import { getDataGridStyles } from "../../components/dataGridStyles";
import { customers } from "../../data/sprintCareData";
import { tokens } from "../../theme";
import { searchRecords } from "../../utils/search";

const Customers = ({ searchQuery = "" }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const rows = searchRecords(customers, searchQuery);
  const columns = [
    {
      field: "ownerName",
      headerName: "Owner Name",
      flex: 1,
      cellClassName: "name-column--cell",
    },
    { field: "phone", headerName: "Phone", flex: 1 },
    { field: "plateNumber", headerName: "Plate Number", flex: 0.8 },
    { field: "vehicleType", headerName: "Vehicle Type", flex: 0.8 },
    { field: "lastService", headerName: "Last Activity", flex: 1.4 },
  ];

  return (
    <Box m="20px">
      <Header
        title="CUSTOMERS"
        subtitle="Owner contacts, vehicles, plate numbers, and recent service activity"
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

export default Customers;
