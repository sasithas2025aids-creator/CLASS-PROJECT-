
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Project from "./pages/Project";
import Tasks from "./pages/Tasks";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Calender from "./pages/Calender";
import Clients from "./pages/Clients";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import Team from "./pages/Team";

// Admin pages
import Adminlayout from "./pages/Admin/Adminlayout";
import AdminDashboard from "./pages/Admin/Dashboard";
import AdminSettings from "./pages/Admin/Settings";
import Userdetails from "./pages/Admin/Userdetails";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Login and Register */}
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Existing Routes */}
                <Route path="/project" element={<Project />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/calender" element={<Calender />} />
                <Route path="/clients" element={<Clients />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/team" element={<Team />} />

                {/* Admin Routes */}
                <Route path="/admin" element={<Adminlayout />}>
                    <Route path="dashboard" element={<AdminDashboard />} />
                    <Route path="settings" element={<AdminSettings />} />
                    <Route path="userdetails" element={<Userdetails />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}

export default App;
