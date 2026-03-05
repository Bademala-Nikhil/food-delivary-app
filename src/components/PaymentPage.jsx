import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function PaymentPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#E7C35A]">

      <div className="flex items-center justify-center relative pt-10 pb-6">
        <button onClick={() => navigate(-1)} className="absolute left-6">
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-white text-2xl font-semibold">
          Payment
        </h1>
      </div>

      <motion.div
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        className="bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24 min-h-[80vh]"
      >
        <h2 className="font-semibold">Shipping Address</h2>

        <div className="bg-[#E6D9A5] rounded-full px-4 py-2 mt-3 text-sm">
          778 Locust View Drive Oaklanda, CA
        </div>

        <h2 className="font-semibold mt-8">Payment Method</h2>

        <div className="mt-3 bg-[#F7D6C9] rounded-full px-4 py-2">
          **** ** ** 43 /00 /000
        </div>

        <div className="mt-8 flex justify-between">
          <span>Delivery Time</span>
          <span className="text-[#EB4A1D]">25 mins</span>
        </div>

        <button
          onClick={() => navigate("/confirmed")}
          className="w-[140px] h-[40px] bg-[#F7D6C9] rounded-full text-[#EB4A1D] mx-auto block mt-16"
        >
          Pay Now
        </button>
      </motion.div>
    </div>
  );
}