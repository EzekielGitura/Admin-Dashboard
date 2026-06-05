import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";
import Dashboard from "./scenes/dashboard";
import Staff from "./scenes/staff";
import Payments from "./scenes/payments";
import Customers from "./scenes/customers";
import Form from "./scenes/form";
import Mechanics from "./scenes/mechanics";
import CarWash from "./scenes/carwash";
import Parking from "./scenes/parking";
import Inventory from "./scenes/inventory";
import Reports from "./scenes/reports";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { ColorModeContext, useMode } from "./theme";
import Calendar from "./scenes/calendar/calendar";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);

  return null;
};

function App() {
  const [theme, colorMode] = useMode();
  const [isSidebar, setIsSidebar] = useState(true);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
          <ScrollToTop />
          <Sidebar isSidebar={isSidebar} setIsSidebar={setIsSidebar} />
          <main className={`content ${isSidebar ? "" : "content--expanded"}`}>
            <Topbar />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/mechanics" element={<Mechanics />} />
              <Route path="/car-wash" element={<CarWash />} />
              <Route path="/parking" element={<Parking />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/staff" element={<Staff />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/form" element={<Form />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/calendar" element={<Calendar />} />
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
