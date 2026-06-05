export const getDataGridStyles = (colors) => ({
  "& .MuiDataGrid-root": {
    border: "none",
  },
  "& .MuiDataGrid-cell": {
    borderBottom: "none",
  },
  "& .name-column--cell": {
    color: colors.grey[100],
    fontWeight: 700,
  },
  "& .MuiDataGrid-columnHeaders": {
    backgroundColor: colors.redAccent[700],
    borderBottom: "none",
  },
  "& .MuiDataGrid-virtualScroller": {
    backgroundColor: colors.primary[400],
  },
  "& .MuiDataGrid-footerContainer": {
    borderTop: "none",
    backgroundColor: colors.redAccent[700],
  },
  "& .MuiCheckbox-root": {
    color: `${colors.redAccent[200]} !important`,
  },
  "& .MuiDataGrid-toolbarContainer .MuiButton-text": {
    color: `${colors.grey[100]} !important`,
  },
});
