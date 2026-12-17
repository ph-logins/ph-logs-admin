import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { ThemeProvider } from "./admin/context/ThemeContext";

import Layout from "./admin/layout/AdminLayout";
import Login from "./admin/pages/Login";
import Dashboard from "./admin/pages/Dashboard";
import Transactions from "./admin/pages/Transactions";
import Users from "./admin/pages/Users";
import Orders from "./admin/pages/Orders";
import AdminGift from "./admin/pages/AdminGift";
import Pricing from "./admin/pages/Pricing";


import "./App.css";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>

        <Routes>
          {/* Auth Pages */}
          <Route
            path="/"
            element={<Login />}
          />


          {/* Protected Pages */}
          <Route element={<Layout />}>

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/users"
              element={<Users />}
            />

            <Route
              path="/orders"
              element={<Orders />}
            />

            <Route
              path="/admin-gift"
              element={<AdminGift />}
            />  

            <Route
              path="/transactions"
              element={<Transactions />}
            />

            <Route
              path="/pricing"
              element={<Pricing />}
            />

          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
