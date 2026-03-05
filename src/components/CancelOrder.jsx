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
import { useState } from "react";
import TopBar from "./TopBar";

export default function CancelOrder() {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [selected, setSelected] = useState("");

  const reasons = [
    "Lorem ipsum dolor sit amet",
    "Lorem ipsum dolor sit amet",
    "Lorem ipsum dolor sit amet",
    "Lorem ipsum dolor sit amet",
    "Lorem ipsum dolor sit amet",
  ];

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col overflow-hidden">

      {/* Mobile TopBar */}
      <div className="md:hidden">
        <TopBar />
      </div>

      {/* Header */}
      <div className="flex items-center justify-center relative pt-6 pb-6">

        <button
          onClick={() => navigate(-1)}
          className="absolute left-6"
        >
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-white text-2xl font-semibold">
          Cancel Order
        </h1>
      </div>

      {/* First Screen */}
      {!submitted ? (
        <motion.div
          initial={{ y: 150 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
        >

          {/* Subtitle */}
          <p className="text-gray-600 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Praesent pellentesque congue lorem, vel tincidunt tortor.
          </p>

          {/* Reasons */}
          <div className="mt-6 space-y-4">

            {reasons.map((item, i) => (
              <div key={i}>
                <div className="flex justify-between items-center py-2">

                  <span className="text-[#3C2B2B]">
                    {item}
                  </span>

                  <button
                    onClick={() => setSelected(i)}
                    className={`w-5 h-5 rounded-full border border-[#EB4A1D] ${
                      selected === i ? "bg-[#EB4A1D]" : ""
                    }`}
                  />

                </div>

                <div className="border-b border-[#E8B8A4]" />
              </div>
            ))}
          </div>

          {/* Others */}
          <div className="mt-6">
            <label className="text-[#3C2B2B] font-medium">
              Others
            </label>

            <textarea
              placeholder="Others reason..."
              className="mt-3 w-full h-[95px] bg-[#E6D9A5] rounded-[20px] p-4 outline-none resize-none"
            />
          </div>

          {/* Submit */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.03 }}
            onClick={() => setSubmitted(true)}
            className="w-[142px] h-[36px] bg-[#EB4A1D] text-white rounded-full mx-auto block mt-8"
          >
            Submit
          </motion.button>

        </motion.div>
      ) : (
        /* Success Screen */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex-1 flex flex-col items-center justify-center px-8 text-center"
        >

          {/* Cancel Circle */}
          <div className="w-[140px] h-[140px] rounded-full border-[6px] border-[#EB4A1D] flex items-center justify-center">
            <div className="w-4 h-4 bg-[#EB4A1D] rounded-full" />
          </div>

          {/* Headline */}
          <h2 className="text-[#3C2B2B] text-4xl font-bold mt-8">
            ¡Order Cancelled!
          </h2>

          {/* Subtitle */}
          <p className="text-[#3C2B2B] text-lg mt-4 leading-relaxed">
            Your order has been successfully cancelled
          </p>

          {/* Bottom Subtitle */}
          <p className="text-[#3C2B2B] text-lg mt-32 leading-relaxed max-w-[320px]">
            If you have any question reach directly to our customer support
          </p>

        </motion.div>
      )}

      {/* Bottom Nav */}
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