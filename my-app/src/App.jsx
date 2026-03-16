import React from "react";
import { Routes, Route } from "react-router-dom";
import { Outlet } from "react-router-dom";

/* ================= PUBLIC ================= */
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginForm from "./components/authentication/LoginForm";
import Hero from "./components/Hero";
import WhyChoose from "./components/WhyChoose";
import HowItWorks from "./components/HowItWorks";
import UserReviews from "./components/UserReviews";
import Promo from "./components/Promo";
import SignUp from "./components/authentication/Signup";
import About from "./components/About";
import ContactUs from "./components/ContactUs";
import ProtectedRoute from "./components/authentication/ProtectedRoute";

/* ================= USER ================= */
import UserDashboard from "./userDashboard/UserDashboard";
import UserHome from "./userDashboard/UserHome";
import UserForm from "./userDashboard/UserForm";
import UserPending from "./userDashboard/UserPending";
import UserHistory from "./userDashboard/UserHistory";
import UserCommunication from "./userDashboard/UserCommunication";

/* ================= ADMIN ================= */
import AdminDashboard from "./adminDashboard/AdminDashboard";
import AdminHome from "./adminDashboard/AdminHome";
import AllUsers from "./adminDashboard/AllUsers";
// import SubAdminOverview from "./adminDashboard/SubAdminOverview";
// import EmployeeOverview from "./adminDashboard/EmployeeOverview";
import Billing from "./adminDashboard/Billing";
import FormManagement from "./adminDashboard/FormManagement";
import FormCategory from "./adminDashboard/Formcategory";
import Profile from "./adminDashboard/Profile";
import Settings from "./adminDashboard/Settings";



/* ================= SUB ADMIN ================= */
import SubAdminDashboard from "./subAdminDashboard/SubAdminDashboard";
import SubAdminHome from "./subAdminDashboard/SubAdminHome";
import RequestFromAdmin from "./subAdminDashboard/RequestFromAdmin";
import TeamsManagement from "./subAdminDashboard/TeamsManagement";
import EmployeeWorkload from "./subAdminDashboard/EmployeeWorkload";
import AssignForm from "./subAdminDashboard/AssignForm";
import RequestTracking from "./subAdminDashboard/RequestTracking";
import SubAdminCommunication from "./subAdminDashboard/Communication";


/* ================= EMPLOYEE ================= */
import EmployeeDashboard from "./employeeDashboard/EmployeeDashboard";
import EmployeeHome from "./employeeDashboard/EmployeeHome";
import RequestInbox from "./employeeDashboard/RequestInbox";
import PendingRequests from "./employeeDashboard/PendingRequests";
import CompletedRequests from "./employeeDashboard/CompletedRequests";
import EmployeeCommunication from "./employeeDashboard/Communication";
import FormsPage from "./components/FormsPage";

/* ================= AUTH ================= */
// import ProtectedRoute from "./components/ProtectedRoute";

/* ================= HOME PAGE ================= */
const HomePage = () => (
  <>
    <Hero />
    <WhyChoose />
    <HowItWorks />
    <UserReviews />
    <Promo />
  </>
);

/* ================= PUBLIC LAYOUT ================= */
const PublicLayout = () => (
  <>
    <Navbar />
    <Outlet />
    <Footer />
  </>
);

/* ================= APP ================= */
const App = () => {
  return (
    <Routes>

      {/* ========== PUBLIC ROUTES ========== */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="login" element={<LoginForm />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<ContactUs />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="forms" element={<FormsPage />} />

        <Route path="why-choose-us" element={<WhyChoose />} />
        
      </Route>

      
      {/* ========== USER ROUTES ========== */}
<Route
  path="/user"
  element={<ProtectedRoute allowedRoles={["user"]} />}
>
  <Route element={<UserDashboard />}>
    <Route index element={<UserHome />} />
    <Route path="forms" element={<UserForm />} />
    <Route path="pending" element={<UserPending />} />
    <Route path="history" element={<UserHistory />} />
    <Route path="communication" element={<UserCommunication />} />
  </Route>
</Route>

      {/* ========== ADMIN ROUTES ========== */}

      {/* ========== ADMIN ROUTES ========== */}
      <Route
        path="/admin"
        element={<ProtectedRoute allowedRoles={["admin"]} />}
      >
        <Route element={<AdminDashboard />}>
          <Route index element={<AdminHome />} />
          <Route path="users" element={<AllUsers />} />
          {/* <Route path="subAdmin" element={<SubAdminOverview />} /> */}
          {/* <Route path="employee" element={<EmployeeOverview />} /> */}
          <Route path="billing" element={<Billing />} />
          <Route path="formManagement" element={<FormManagement />} />
          <Route path="form-category" element={<FormCategory />} />  
          
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Route>




      {/* ========== SUB ADMIN ROUTES ========== */}
<Route
  path="/subadmin"
  element={<ProtectedRoute allowedRoles={["subadmin"]} />}
>
  <Route element={<SubAdminDashboard />}>
    <Route index element={<SubAdminHome />} />
    <Route path="requests" element={<RequestFromAdmin />} />
    <Route path="teams" element={<TeamsManagement />} />
    <Route path="workload" element={<EmployeeWorkload />} />
    <Route path="assign-form" element={<AssignForm />} />
    <Route path="request-tracking" element={<RequestTracking />} />
    <Route path="communication" element={<SubAdminCommunication />} />
  </Route>
</Route>

{/* ========== EMPLOYEE ROUTES ========== */}
<Route
  path="/employee"
  element={<ProtectedRoute allowedRoles={["employee"]} />}
>
  <Route element={<EmployeeDashboard />}>
    <Route index element={<EmployeeHome />} />
    <Route path="requests" element={<RequestInbox />} />
    <Route path="teams" element={<RequestInbox />} />
    <Route path="workload" element={<EmployeeWorkload />} />
    <Route path="assign-form" element={<AssignForm />} />
    <Route path="request-tracking" element={<RequestTracking />} />
    <Route path="pending" element={<PendingRequests />} />
    <Route path="completed" element={<CompletedRequests />} />
    <Route path="communication" element={<EmployeeCommunication />} />
  </Route>
</Route>
    </Routes>
  );
};

export default App;

