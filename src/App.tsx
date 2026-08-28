import { Route, Routes } from "react-router-dom";
import About from "./components/About";
import Footer from "./components/Footer";
import Hero from "./components/hero";
import Navbar from "./components/Navbar";
import SectionEvent from "./components/SectionEvent";
import HomeView from "./pages/HomeView";
import PublicLayout from "./layout/PublicLayout";
import EventView from "./pages/EventView";
import LoginView from "./pages/LoginView";
import DashboardLayout from "./layout/DashboardLayout";
import DetailPage from "./pages/DetailPage";
import DashboardView from "./pages/DashboardView";
import PublicRoute from "./Guard/PublicRoute";
import ProtectedRoute from "./Guard/ProtectedRoute";
import DashboardEvent from "./pages/DashboardEvent";
import CreateEvent from "./pages/dashboard/CreateEvent";
import UpdateEvent from "./pages/dashboard/UpdateEvent";
import DashboardBookingView from "./pages/DashboardBookingView";
function App() {
    return (
        <>
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route index element={<HomeView />} />
                    <Route path="/event" element={<EventView />} />
                    <Route path="/event/:id" element={<DetailPage />} />
                </Route>
                {/* Public Routes */}
                <Route element={<PublicRoute />}>
                    <Route path="/login" element={<LoginView />} />
                </Route>
                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<DashboardLayout />}>
                        <Route index element={<DashboardView />} />
                        <Route path="events" element={<DashboardEvent />} />
                        <Route path="events/create" element={<CreateEvent />} />
                        <Route path="events/:id/edit" element={<UpdateEvent />} />
                        <Route path="booking" element={<DashboardBookingView />} />
                    </Route>
                </Route>
            </Routes>
        </>
    );
}

export default App;
