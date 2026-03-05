import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function OrderConfirmed() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col items-center justify-center px-8">

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      >
        <div className="w-[140px] h-[140px] rounded-full border-4 border-[#EB4A1D] flex items-center justify-center">
          <div className="w-4 h-4 rounded-full bg-[#EB4A1D]" />
        </div>
      </motion.div>

      <h2 className="text-4xl font-bold mt-10">
        ¡Order Confirmed!
      </h2>

      <p className="text-center mt-4">
        Your order has been placed successfully
      </p>

      <p className="mt-6">
        Delivery by Thu, 29th, 4:00 PM
      </p>

      <button
        onClick={() => navigate("/delivery")}
        className="text-[#EB4A1D] mt-4"
      >
        Track my order
      </button>

      <p className="text-center mt-20 text-sm">
        If you have any questions, please reach out directly to our customer support
      </p>
    </div>
  );
}