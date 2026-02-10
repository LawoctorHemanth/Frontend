import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Loginpage/components/Login";
import Register from "./pages/Register/components/Register";
import Dashboard from "./pages/Dashboard/components/Dashboard";
import CaseRegister from "./pages/Caseregister/components/CaseRegister";
import Layout from "./pages/Dashboard/components/Layout";
import Advocate from "./pages/Dashboard/components/Advocate";
import Associate from "./pages/Dashboard/components/Associate";
import CaseHistory from "./pages/CaseHistory/components/CaseHistory";
import CaseDetail from "./pages/CaseHistory/components/CaseDetail";
import CalltoLawyer from "./pages/CalltoLawyer/components/CalltoLawyer";
import AboutUs from "./pages/AboutUs/AboutUs";
import Home from "./pages/Home/Home";
import Profile from "./pages/Profile/Profile";
import ComingSoon from "./pages/ComingSoon";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route  element={<Layout />}>
          <Route  path="/client-dashboard" element={<Dashboard />} />
          <Route path="/caseregister" element={<CaseRegister />} />
          <Route path="/advocate-dashboard" element={< Advocate/>} />
          <Route path="/associate-dashboard" element={<Associate />} />
          <Route path="/casehistory" element={<CaseHistory />} />
        {/* <Route path="/case/:case_id" element={<CaseDetail />} /> */}
           {/* <Route path="/case/:caseId" element={<CaseDetail />} /> */}

             <Route path="/case/:id" element={<CaseDetail />} /> 
          <Route path="/calltolawyer" element={<CalltoLawyer />} />
          <Route path="/about" element={<AboutUs />} />
           <Route path="/home" element={<Home />} />
           <Route path="/profile" element={<Profile/>} />


                 <Route path="/services" element={<ComingSoon pageName="Services" />} />
        <Route path="/practice-areas" element={<ComingSoon pageName="Practice Areas" />} />
        <Route path="/qa" element={<ComingSoon pageName="Q/A" />} />
        <Route path="/contact" element={<ComingSoon pageName="Contact Us" />} />
        
<Route path="/vip" element={<ComingSoon pageName="VIP - VVIP Services" />} />
      <Route path="/nri" element={<ComingSoon pageName="NRI Services" />} />
      <Route path="/wallet" element={<ComingSoon pageName="My Wallet" />} />
      <Route path="/orders" element={<ComingSoon pageName="My Orders" />} />
      <Route path="/transactions" element={<ComingSoon pageName="Transactions" />} />
      <Route path="/call-logs" element={<ComingSoon pageName="Call Logs" />} />
      <Route path="/payments" element={<ComingSoon pageName="Payments" />} />
      <Route path="/news" element={<ComingSoon pageName="News - Events" />} />
      <Route path="/faqs" element={<ComingSoon pageName="FAQs" />} />
      <Route path="/blogs" element={<ComingSoon pageName="Legal Blogs" />} />
      <Route path="/social" element={<ComingSoon pageName="Our Social Presence" />} />
      <Route path="/dictionary" element={<ComingSoon pageName="Dictionary" />} />
      <Route path="/products" element={<ComingSoon pageName="Products" />} />
        
        </Route>
      </Routes>
    </Router>
  );3
}

export default App;
