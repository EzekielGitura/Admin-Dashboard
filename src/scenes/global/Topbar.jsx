import { Box, IconButton, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import InputBase from "@mui/material/InputBase";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";

const Topbar = ({ searchQuery, setSearchQuery }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box display="flex" justifyContent="space-between" p={2}>
      <Box
        display="flex"
        backgroundColor={colors.primary[400]}
        borderRadius="3px"
        width="min(360px, 100%)"
      >
        <InputBase
          sx={{ ml: 2, flex: 1 }}
          placeholder="Search plate, customer, service"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
        />
        <IconButton
          aria-label={searchQuery ? "Clear search" : "Search"}
          type="button"
          onClick={() => searchQuery && setSearchQuery("")}
          sx={{ p: 1 }}
        >
          {searchQuery ? <CloseIcon /> : <SearchIcon />}
        </IconButton>
      </Box>
    </Box>
  );
};

export default Topbar;
