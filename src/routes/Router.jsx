import React from "react";
import { Routes, Route } from "react-router-dom";

// User Pages
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import WhatsappIcons from "../components/WhatsappIcons";
import Banner from "../components/Banner";
import OurServices from "../Pages/OurServices";
import CustomerServices from "../Pages/CustomerServices";
import CustomerChoose from "../Pages/CustomerChoose";
import OrderStatus from "../Pages/OrderStatus";
import SkillsCompany from "../Pages/SkillsCompany";
import AboutUs from "../Pages/AboutUs";
import InternationalCourier from "../Pages/international-courier"
import DomesticCourier from "../Pages/DomesticCourier"
import TrackingPage from "../Pages/tracking"
import AboutTeam from "../Pages/AboutTeam"
import PincodeService from "../Pages/PincodeService"
import ComingSoon from "../Pages/ComignSoon";
import ContactUs from "../Pages/ContactUs";
import ClientPage from "../Pages/ClientPage";
// import ContactPage from "../components/ContactPage";
// import ContactUs from "../pages/ContactUs";
// import PageNotFound from "../components/PageNotFound";
// import AuthForm from "../pages/Auth/AuthForm";
// Public Layout Wrapper (NavBar + Footer etc.)|
import ScrollToTop from "../components/ScrollToTop";

const PublicLayout = ({ children }) => {
  return (
    <>
      <NavBar />
      {children}
      <WhatsappIcons />
      <Footer />
    </>
  );
};

const AppRouter = () => {
  return (
    <>  <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout>
              <Banner />
              <OrderStatus />
              <OurServices />
              <CustomerChoose />
              <CustomerServices />
              <SkillsCompany />
            </PublicLayout>
          }
        ></Route>
        <Route
          path="/AboutUs"
          element={
            <PublicLayout>
              <AboutUs/>
            </PublicLayout>
          }
        />
        <Route
          path="/AboutTeam"
          element={
            <PublicLayout>
              <AboutTeam/>
            </PublicLayout>
          }
        />
        <Route
          path="/international-courier"
          element={
            <PublicLayout>
              <InternationalCourier/>
            </PublicLayout>
          }
        />
         <Route
          path="/DomesticCourier"
          element={
            <PublicLayout>
              <DomesticCourier/>
            </PublicLayout>
          }
        />

         <Route
          path="/tracking"
          element={
            <PublicLayout>
              <TrackingPage/>
            </PublicLayout>
          }
        />
         <Route
          path="/ClientPage"
          element={
            <PublicLayout>
              <ClientPage/>
            </PublicLayout>
          }
        />
        <Route
          path="/PincodeService"
          element={
            <PublicLayout>
              <PincodeService/>
            </PublicLayout>
          }
        />
        <Route
          path="/ComingSoon"
          element={
            <PublicLayout>
              <ComingSoon/>
            </PublicLayout>
          }
        />
          <Route
          path="/ContactUs"
          element={
            <PublicLayout>
              <ContactUs/>
            </PublicLayout>
          }
        />
      </Routes>
    </>
  );
};
export default AppRouter;
