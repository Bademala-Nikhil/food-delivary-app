import { BrowserRouter, Routes, Route } from "react-router-dom";
import Splash from "./components/Splash";
import Welcome from "./components/Welcome";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Onboarding from "./components/Onboarding";
import SetPassword from "./components/SetPassword";
import SetFingerprint from "./components/SetFingerprint";
import HomePage from "./components/Home";
import MyOrders from "./components/MyOrders";
import CancelOrder from "./components/CancelOrder";
import LeaveReview from "./components/LeaveReview";
import MyProfile from "./components/MyProfile";
import DeliveryAddress from "./components/DeliveryAddress";
import PaymentMethods from "./components/PaymentMethods";
import ContactUs from "./components/ContactUs";
import Settings from "./components/Settings";
import Checkout from "./components/Checkout";
import PaymentPage from "./components/PaymentPage";
import OrderConfirmed from "./components/OrderConfirmed";
import DeliveryTime from "./components/DeliveryTime";
import Snacks from "./components/Snacks";
import SnackDetails from "./components/SnackDetails";
import Favorites from "./components/Favorites";
import Meal from "./components/Meals";
import Vegan from "./components/Vegan";
import Dessert from "./components/Dessert";
import Drinks from "./components/Drinks";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/fingerprint" element={<SetFingerprint />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element ={<Signup />} />
        <Route path="/setpassword" element={<SetPassword />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/orders" element={<MyOrders />} />
        <Route path="/cancel-order" element={<CancelOrder />} />
        <Route path="/leave-review" element={<LeaveReview />} />
        <Route path="/profile" element={<MyProfile />} />
        <Route path="/address" element={<DeliveryAddress />} />
        <Route path="/payment" element={<PaymentMethods />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/help" element={<ContactUs />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/checkout" element={<Checkout />} />
<Route path="/paymentpage" element={<PaymentPage />} />
<Route path="/confirmed" element={<OrderConfirmed />} />
<Route path="/delivery" element={<DeliveryTime />} />
<Route path="/snacks" element={<Snacks />} />
<Route path="/snack-details" element={<SnackDetails />} />

<Route path="/meal" element={<Meal />} />
<Route path="/vegan" element={<Vegan />} />
<Route path="/dessert" element={<Dessert />} />
<Route path="/drinks" element={<Drinks />} />
<Route path="/favorites" element={<Favorites />} />
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;