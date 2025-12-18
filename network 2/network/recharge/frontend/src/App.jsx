import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Landing from "./pages/Landing";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Plans from "./pages/Plans";
import Recharge from "./pages/Recharge";
import UserHistory from "./pages/UserHistory";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManagePlans from "./pages/admin/ManagePlans";
import AllRecharges from "./pages/admin/AllRecharges";

import "./App.css";

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/recharge" element={<Recharge />} />
          <Route path="/history" element={<UserHistory />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/plans" element={<ManagePlans />} />
          <Route path="/admin/recharges" element={<AllRecharges />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;