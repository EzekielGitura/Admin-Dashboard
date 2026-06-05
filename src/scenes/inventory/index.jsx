import { Box, Chip, Typography, useTheme } from "@mui/material";
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import Header from "../../components/Header";
import { getDataGridStyles } from "../../components/dataGridStyles";
import { formatCurrency, inventoryItems } from "../../data/sprintCareData";
import { tokens } from "../../theme";
import { searchRecords } from "../../utils/search";

const Inventory = ({ searchQuery = "" }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const rows = searchRecords(inventoryItems, searchQuery);
  const columns = [
    {
      field: "partName",
      headerName: "Spare Part",
      flex: 1.2,
      cellClassName: "name-column--cell",
    },
    { field: "category", headerName: "Category", flex: 0.9 },
    { field: "sku", headerName: "SKU", flex: 0.7 },
    {
      field: "buyingPrice",
      headerName: "Buying Price",
      flex: 0.8,
      renderCell: ({ row }) => formatCurrency(row.buyingPrice),
    },
    {
      field: "sellingPrice",
      headerName: "Selling Price",
      flex: 0.8,
      renderCell: ({ row }) => (
        <Typography color={colors.grey[100]} fontWeight="700">
          {formatCurrency(row.sellingPrice)}
        </Typography>
      ),
    },
    { field: "quantity", headerName: "Qty", flex: 0.5 },
    { field: "reorderLevel", headerName: "Reorder At", flex: 0.7 },
    {
      field: "stockValue",
      headerName: "Stock Value",
      flex: 0.9,
      valueGetter: ({ row }) => row.sellingPrice * row.quantity,
      renderCell: ({ row }) => formatCurrency(row.sellingPrice * row.quantity),
    },
    {
      field: "stockStatus",
      headerName: "Status",
      flex: 0.8,
      renderCell: ({ row }) => {
        const isLow = row.quantity <= row.reorderLevel;
        return (
          <Chip
            label={isLow ? "Low stock" : "In stock"}
            size="small"
            sx={{
              backgroundColor: isLow
                ? colors.redAccent[500]
                : colors.blueAccent[700],
              color: colors.grey[100],
              fontWeight: 700,
            }}
          />
        );
      },
    },
  ];

  return (
    <Box m="20px">
      <Header
        title="INVENTORY"
        subtitle="Monitor spare parts, prices, quantities, stock value, and reorder alerts"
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

export default Inventory;
