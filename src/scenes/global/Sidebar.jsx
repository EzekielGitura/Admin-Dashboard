import { Box, IconButton, Tooltip, Typography, useTheme } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { tokens } from "../../theme";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import LocalCarWashOutlinedIcon from "@mui/icons-material/LocalCarWashOutlined";
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

const navGroups = [
  {
    label: "Departments",
    items: [
      { title: "Dashboard", to: "/", icon: <HomeOutlinedIcon /> },
      { title: "Mechanics", to: "/mechanics", icon: <BuildOutlinedIcon /> },
      {
        title: "Car Wash",
        to: "/car-wash",
        icon: <LocalCarWashOutlinedIcon />,
      },
      { title: "Parking", to: "/parking", icon: <LocalParkingOutlinedIcon /> },
      { title: "Inventory", to: "/inventory", icon: <Inventory2OutlinedIcon /> },
    ],
  },
  {
    label: "Management",
    items: [
      { title: "New Record", to: "/form", icon: <PersonOutlinedIcon /> },
      { title: "Payments", to: "/payments", icon: <ReceiptOutlinedIcon /> },
      { title: "Customers", to: "/customers", icon: <ContactsOutlinedIcon /> },
      { title: "Staff", to: "/staff", icon: <PeopleOutlinedIcon /> },
      {
        title: "Bookings",
        to: "/calendar",
        icon: <CalendarTodayOutlinedIcon />,
      },
    ],
  },
  {
    label: "Analytics",
    items: [{ title: "Reports", to: "/reports", icon: <BarChartOutlinedIcon /> }],
  },
];

const SidebarItem = ({ item, isCollapsed }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const location = useLocation();
  const isActive = location.pathname === item.to;

  const content = (
    <Box
      component={Link}
      to={item.to}
      sx={{
        alignItems: "center",
        borderRadius: "6px",
        color: isActive ? colors.grey[100] : colors.grey[100],
        display: "flex",
        gap: "12px",
        height: "42px",
        justifyContent: isCollapsed ? "center" : "flex-start",
        mb: "4px",
        px: isCollapsed ? 0 : "14px",
        textDecoration: "none",
        transition: "background-color 180ms ease, color 180ms ease",
        backgroundColor: isActive ? colors.redAccent[500] : "transparent",
        "&:hover": {
          backgroundColor: isActive ? colors.redAccent[500] : colors.primary[600],
          color: colors.grey[100],
        },
        "& svg": {
          fontSize: "21px",
        },
      }}
    >
      {item.icon}
      {!isCollapsed && (
        <Typography variant="h5" fontWeight={isActive ? 700 : 600}>
          {item.title}
        </Typography>
      )}
    </Box>
  );

  return isCollapsed ? (
    <Tooltip title={item.title} placement="right">
      {content}
    </Tooltip>
  ) : (
    content
  );
};

const Sidebar = ({ isSidebar, setIsSidebar }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const isCollapsed = !isSidebar;

  return (
    <Box
      component="aside"
      sx={{
        backgroundColor: colors.primary[500],
        borderRight: `1px solid ${colors.primary[600]}`,
        boxShadow: "12px 0 30px rgba(0, 0, 0, 0.28)",
        color: colors.grey[100],
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        left: 0,
        overflow: "visible",
        position: "fixed",
        top: 0,
        transition: "width 220ms ease",
        width: isCollapsed ? "78px" : "286px",
        zIndex: 20,
      }}
    >
      <IconButton
        aria-label={isCollapsed ? "Open menu" : "Close menu"}
        onClick={() => setIsSidebar((current) => !current)}
        sx={{
          backgroundColor: colors.redAccent[500],
          border: `3px solid ${colors.primary[400]}`,
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
          color: colors.grey[100],
          height: "44px",
          position: "absolute",
          right: "-22px",
          top: "24px",
          width: "44px",
          zIndex: 2,
          "&:hover": {
            backgroundColor: colors.redAccent[600],
          },
        }}
      >
        <MenuOutlinedIcon />
      </IconButton>

      <Box
        sx={{
          alignItems: "center",
          borderBottom: `1px solid ${colors.primary[600]}`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          minHeight: isCollapsed ? "104px" : "204px",
          px: isCollapsed ? "12px" : "24px",
          py: "22px",
          transition: "min-height 220ms ease, padding 220ms ease",
        }}
      >
        <Box
          component="img"
          alt="Sprint Care Auto"
          src="/assets/sprintcare-logo.png"
          sx={{
            borderRadius: "8px",
            display: "block",
            height: isCollapsed ? "48px" : "116px",
            objectFit: "contain",
            transition: "height 220ms ease, width 220ms ease",
            width: isCollapsed ? "48px" : "210px",
          }}
        />
        {!isCollapsed && (
          <Box textAlign="center" mt="14px">
            <Typography variant="h4" fontWeight="800" letterSpacing="0">
              Sprint Care Auto
            </Typography>
            <Typography variant="h6" color={colors.grey[100]}>
              Services and repair
            </Typography>
          </Box>
        )}
      </Box>

      <Box
        component="nav"
        sx={{
          flex: 1,
          overflowY: "auto",
          px: isCollapsed ? "12px" : "18px",
          py: "18px",
        }}
      >
        {navGroups.map((group) => (
          <Box key={group.label} mb="18px">
            {!isCollapsed && (
              <Typography
                variant="h6"
                color={colors.grey[100]}
                fontWeight="700"
                sx={{ mb: "8px", px: "10px", textTransform: "uppercase" }}
              >
                {group.label}
              </Typography>
            )}
            {group.items.map((item) => (
              <SidebarItem
                key={item.to}
                item={item}
                isCollapsed={isCollapsed}
              />
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Sidebar;
