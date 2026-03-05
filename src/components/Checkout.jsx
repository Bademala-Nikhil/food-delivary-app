import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
} from "lucide-react";
import TopBar from "./TopBar";
import shake from "../assets/shake.png";
import pizza from "../assets/pizza.png";

export default function Checkout() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col">

      <div className="md:hidden">
        <TopBar />
      </div>

      <div className="flex items-center justify-center relative pt-6 pb-6">
        <button onClick={() => navigate(-1)} className="absolute left-6">
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-white text-2xl font-semibold">
          Confirm Order
        </h1>
      </div>

      <motion.div
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-6 pt-6 pb-24"
      >
        <h2 className="font-semibold text-lg">Shipping Address</h2>

        <div className="bg-[#E6D9A5] rounded-full px-4 py-2 mt-3 text-sm">
          778 Locust View Drive Oaklanda, CA
        </div>

        <h2 className="font-semibold text-lg mt-6">Order Summary</h2>

        {[shake, pizza].map((img, i) => (
          <div key={i} className="flex gap-4 mt-4 border-b pb-4">
            <img src={img} className="w-[72px] h-[72px] rounded-[15px]" />

            <div className="flex-1">
              <h3>{i === 0 ? "Strawberry Shake" : "Broccoli Lasagna"}</h3>
              <p className="text-[#EB4A1D]">
                ${i === 0 ? "20.00" : "12.99"}
              </p>
            </div>
          </div>
        ))}

        <div className="space-y-3 mt-8">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>$32.00</span>
          </div>

          <div className="flex justify-between">
            <span>Tax and Fees</span>
            <span>$5.00</span>
          </div>

          <div className="flex justify-between">
            <span>Delivery</span>
            <span>$3.00</span>
          </div>

          <div className="border-b border-dashed" />

          <div className="flex justify-between text-xl">
            <span>Total</span>
            <span>$40.00</span>
          </div>
        </div>

        <button
          onClick={() => navigate("/paymentpage")}
          className="w-[150px] h-[40px] bg-[#F7D6C9] rounded-full text-[#EB4A1D] mx-auto block mt-10"
        >
          Place Order
        </button>
      </motion.div>

      <div className="h-[61px] bg-[#EB4A1D] rounded-t-[30px] flex justify-around items-center">
        <Home color="white" size={22} />
        <UtensilsCrossed color="white" size={22} />
        <Heart color="white" size={22} />
        <ClipboardList color="white" size={22} />
        <Headphones color="white" size={22} />
      </div>
    </div>
  );
}