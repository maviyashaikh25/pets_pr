import AOS from "aos";
import { useEffect, useState} from "react";
import SrollTop from "./components/common/ScrollTop";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/scrollbar";
import "swiper/css/effect-cards";
import "aos/dist/aos.css";
import "./styles/index.scss";
import { Provider } from "react-redux";
import { store } from "./store/store";

if (typeof window !== "undefined") {
  import("bootstrap");
}

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollTopBehaviour from "./components/common/ScrollTopBehaviour";
import LiveChat from "./components/LiveChat";
import LocationPrompt from "./components/common/LocationPrompt";

// Import pages...
import Home from "./pages";
import Home_1 from "./pages/homes/home_1";
import BlogListV1 from "./pages/blogs/blog-list-v1";
import BlogSingleDynamic from "./pages/blogs/blog-details";
import NotFoundPage from "./pages/not-found";
import About from "./pages/others/about";
import BecomeExpert from "./pages/others/become-expert";
import PricingLink from "./pages/others/pricingLink";
import HelpCenter from "./pages/others/help-center";
import LogIn from "./pages/others/login";
import SignUp from "./pages/others/signup";
import Terms from "./pages/others/terms";
import Privacy from "./pages/others/privacy";
import Shipping from "./pages/others/Shipping";
import Pricing from "./pages/others/pricing";
import Cancellation from "./pages/others/cancellation";
import Invoice from "./pages/others/invoice";
import DBDashboard from "./pages/dashboard/dashboard/db-dashboard";
import DBBooking from "./pages/dashboard/dashboard/db-booking";
import DBBookmark from "./pages/dashboard/dashboard/db-bookmark";
import DBWishlist from "./pages/dashboard/dashboard/db-wishlist";
import DBSettings from "./pages/dashboard/dashboard/db-settings";

import VendorMarketingGrow from "./pages/dashboard/vendor-dashboard/grow";
import VendorMarketingLeads from "./pages/dashboard/vendor-dashboard/leads";
import VendorMarketingLeadDetails from "./pages/dashboard/vendor-dashboard/lead-details";
import VendorMarketingGrowBudget from "./pages/dashboard/vendor-dashboard/grow-budget";
import VendorMarketingGrowMedia from "./pages/dashboard/vendor-dashboard/grow-media";
import VendorMarketingGrowCampaignSetting from "./pages/dashboard/vendor-dashboard/grow-campaign-setting";
import VendorMarketingGrowCampaignPay from "./pages/dashboard/vendor-dashboard/grow-campaign-pay";
import VendorMarketingOverview from "./pages/dashboard/vendor-dashboard/overview";
import VendorMarketingGoogle from "./pages/dashboard/vendor-dashboard/marketing-google";
import VendorMarketingFacebook from "./pages/dashboard/vendor-dashboard/marketing-facebook";


import VendorAddHotel from "./pages/dashboard/vendor-dashboard/add-hotel";
import VendorBooking from "./pages/dashboard/vendor-dashboard/booking";
import BVVendorHotel from "./pages/dashboard/vendor-dashboard/hotels";
import BDVendorRecovery from "./pages/dashboard/vendor-dashboard/recovery";
import VendorDashboard from "./pages/dashboard/vendor-dashboard/dashboard";
import HotelListPage1 from "./pages/hotel/hotel-list-v1";
import HotelSingleV1Dynamic from "./pages/hotel/hotel-single-v1";
import BookingPage from "./pages/hotel/booking-page";
import Contact from "./pages/others/contact";
import Booking from "./pages/booking";
import AdminDashboard from "./pages/dashboard/admin-dashboard/dashboard";
import Subscription from "./pages/dashboard/admin-dashboard/subscription/index";
import AdminAddVenue from "./pages/dashboard/admin-dashboard/add-venue";
import AdminBooking from "./pages/dashboard/admin-dashboard/booking";
import BVAdminHotel from "./pages/dashboard/admin-dashboard/hotels";
import BDAdminRecovery from "./pages/dashboard/admin-dashboard/recovery";
import Registration from "./pages/others/registration";
import Business_Login from "./pages/others/business-login";
import City from "./pages/dashboard/admin-dashboard/city";
import Service from "./pages/dashboard/admin-dashboard/services";
import ClaimedBusiness from "./pages/dashboard/admin-dashboard/claim-business";
import Regions from "./pages/dashboard/admin-dashboard/region";
import Category from "./pages/dashboard/admin-dashboard/category";
import Users from "./pages/dashboard/admin-dashboard/users";
import AdminAddUser from "./pages/dashboard/admin-dashboard/add-user";
import Venue from "./pages/dashboard/admin-dashboard/venue";
import AdminAddVendor from "./pages/dashboard/admin-dashboard/add-vendor";
import VendorsListing from "./pages/hotel/vendors-listing";
import VendorSingle from "./pages/hotel/vendor-single";
import Vendors from "./pages/dashboard/admin-dashboard/vendors";
import Hotels from "./components/hotels/Hotels";
import DBSendEmail from "./pages/dashboard/dashboard/db-send-email";
// import UserTour from "./pages/others/tour/UserTour";
import PaymentSuccess from "./components/pricingLink/PaymentSuccess";
import UserLeads from "./pages/dashboard/admin-dashboard/user-leads/index";
import Analytics from "./pages/dashboard/admin-dashboard/analytics/index";
import AutomatedEmail from "./pages/dashboard/admin-dashboard/automated-email/index";

const TOUR_STORAGE_KEY = 'wedeazzy_user_tour_status';

const App = () => {
  const [showModal, setShowModal] = useState(false);
  const [showLocationPrompt, setShowLocationPrompt] = useState(false);
  const [locationAsked, setLocationAsked] = useState(false);
  const [runTour, setRunTour] = useState(false);
useEffect(() => {
  AOS.init({ once: true });
}, []);
  useEffect(() => {
    const hasSeenTour = localStorage.getItem(TOUR_STORAGE_KEY);
    if (!hasSeenTour) {
      setShowModal(true);
    }
    // Show location prompt when the app loads if the user hasn't declined
    const declined = localStorage.getItem("wedeazzy_user_location_declined");
    const coords = localStorage.getItem("wedeazzy_user_coords");
    if (!declined && !coords && !locationAsked) {
      setLocationAsked(true);
      setTimeout(() => {
        setShowLocationPrompt(true);
      }, 750);
    }
  }, [locationAsked]);

  const handleAcceptTour = () => {
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    setShowModal(false);
    setRunTour(true);
  };

  const handleDeclineTour = () => {
    localStorage.setItem(TOUR_STORAGE_KEY, 'true');
    setShowModal(false);
    setRunTour(false);
  };
  return (
    <main>
      <Provider store={store}>
        <BrowserRouter>
          <LiveChat /> 
          
          <LocationPrompt
            open={showLocationPrompt}
            onClose={(didAllow) => {
              // If user allowed, store coords already set by the prompt; the pages will pick it up
              setShowLocationPrompt(false);
            }}
          />
          {/* <UserTour
            runTour={runTour}
            setRunTour={setRunTour}
            showAskModal={showModal}
            onAccept={handleAcceptTour}
            onDecline={handleDeclineTour}
          /> */}
          <Routes>
            <Route path="/">
              <Route index element={<Home />} />
              <Route path="home" element={<Home_1 />} />
              <Route path="vendor-categories" element={<Hotels />} />
              <Route path="blog" element={<BlogListV1 />} />
              <Route path="blog-details/:id" element={<BlogSingleDynamic />} />
              <Route path="*" element={<NotFoundPage />} />
              <Route path="about" element={<About />} />
              <Route path="become-expert" element={<BecomeExpert />} />
              <Route path="pricing" element={<PricingLink />} />
              <Route path="help-center" element={<HelpCenter />} />
              <Route path="signup" element={<SignUp />} />
              <Route path="login" element={<LogIn role={"user"} />} />
              <Route path="admin-login" element={<LogIn role={"admin"} />} />
              <Route path="registration" element={<Registration />} />
              <Route path="business-login" element={<Business_Login />} />
              <Route path="terms" element={<Terms />} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="shipping" element={<Shipping />} />
              <Route path="pricingpolicy" element={<Pricing />} />
              <Route path="cancellation" element={<Cancellation />} />
              <Route path="invoice" element={<Invoice />} />
              <Route path="contact" element={<Contact />} />
              <Route path="booking" element={<Booking />} />
              <Route path="destinations" element={<HotelListPage1 />} />
              <Route path="payment-success" element={<PaymentSuccess/>}/>

              <Route path="admin-dashboard">
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="subscription" element={<Subscription />} />
                <Route path="userleads" element={<UserLeads />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="automated-email" element={<AutomatedEmail />} />
                <Route path="categories" element={<Category />} />
                <Route path="city" element={<City />} />
                <Route path="services" element={<Service />} />
                <Route path="claim-business" element={<ClaimedBusiness />} />
                <Route path="regions" element={<Regions />} />
                <Route path="users" element={<Users />} />
                <Route path="user/:mode" element={<AdminAddUser />} />
                <Route path="venues" element={<Venue />} />
                <Route path="venue/:mode" element={<AdminAddVenue />} />
                <Route path="vendors" element={<Vendors />} />
                <Route path="vendor/:mode" element={<AdminAddVendor />} />
                <Route path="booking" element={<AdminBooking />} />
                <Route path="hotels" element={<BVAdminHotel />} />
                <Route path="recovery" element={<BDAdminRecovery />} />
                <Route path="send-email" element={<DBSendEmail />} />
                <Route path="settings" element={<DBSettings />} />
                

                <Route path="grow" element={<VendorMarketingGrow />} />
                <Route
                  path="grow-budget/:id"
                  element={<VendorMarketingGrowBudget />}
                />
                <Route
                  path="grow-media"
                  element={<VendorMarketingGrowMedia />}
                />
                <Route
                  path="grow-campaign-setting"
                  element={<VendorMarketingGrowCampaignSetting />}
                />
                <Route
                  path="grow-campaign-pay"
                  element={<VendorMarketingGrowCampaignPay />}
                />

                <Route path="leads" element={<VendorMarketingLeads />} />
                <Route
                  path="lead-details/:lead_id/:title"
                  element={<VendorMarketingLeadDetails />}
                />

                <Route path="overview" element={<VendorMarketingOverview />} />
                <Route path="google_ads" element={<VendorMarketingGoogle />} />
                <Route
                  path="facebook_ads"
                  element={<VendorMarketingFacebook />}
                />


              </Route>

              <Route path="dashboard">
                <Route path="db-dashboard" element={<DBDashboard />} />
                <Route path="db-booking" element={<DBBooking />} />
                <Route path="db-bookmarks" element={<DBBookmark />} />
                <Route path="db-wishlist" element={<DBWishlist />} />
                <Route path="db-settings" element={<DBSettings />} />
              </Route>

              <Route path="vendor-dashboard">
                <Route path="dashboard" element={<VendorDashboard />} />
                <Route path="add-hotel" element={<VendorAddHotel />} />
                <Route path="booking" element={<VendorBooking />} />
                <Route path="hotels" element={<BVVendorHotel />} />
                <Route path="venues" element={<Venue />} />
                <Route path="recovery" element={<BDVendorRecovery />} />
              </Route>

              <Route path="venues" element={<HotelListPage1 />} />
              <Route path="vendors" element={<VendorsListing />} />

              <Route
                path="venue/:city/:region/:id"
                element={<HotelSingleV1Dynamic />}
              />
              <Route
                path="vendor/:city/:region/:id"
                element={<VendorSingle />}
              />
              <Route path="booking-page" element={<BookingPage />} />
            </Route>
          </Routes>

          <ScrollTopBehaviour />
        </BrowserRouter>

        <SrollTop />
      </Provider>
    </main>
  );
}

export default App;