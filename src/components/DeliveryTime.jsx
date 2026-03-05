import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function DeliveryTime() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#E7C35A]">

      <div className="flex items-center justify-center relative pt-10 pb-6">
        <button onClick={() => navigate(-1)} className="absolute left-6">
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-white text-2xl font-semibold">
          Delivery time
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

        <div className="h-[180px] bg-[#ddd] rounded-[20px] mt-6 flex items-center justify-center">
          Map
        </div>

        <div className="mt-6 flex justify-between">
          <span>Estimated Delivery</span>
          <span className="text-[#EB4A1D]">25 mins</span>
        </div>

        <div className="space-y-3 mt-6 text-sm">
          <p>• Your order has been accepted — 2 min</p>
          <p>• Restaurant is preparing — 5 min</p>
          <p>• Delivery on the way — 10 min</p>
          <p>• Delivered — 8 min</p>
        </div>

        <div className="flex gap-4 mt-10">
          <button
            onClick={() => navigate("/home")}
            className="flex-1 h-[40px] bg-[#F7D6C9] rounded-full text-[#EB4A1D]"
          >
            Return Home
          </button>

          <button className="flex-1 h-[40px] bg-[#EB4A1D] rounded-full text-white">
            Track Order
          </button>
        </div>
      </motion.div>
    </div>
  );
}