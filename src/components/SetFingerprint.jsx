import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Fingerprint,
  Home,
  Heart,
  ClipboardList,
  Headphones,
  UtensilsCrossed,
} from "lucide-react";
import TopBar from "./TopBar";

export default function SetFingerprint() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col relative overflow-hidden">

      {/* Mobile Top Bar */}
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
          Set Your Fingerprint
        </h1>

      </div>

      {/* Main Section */}
      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          flex-1
          bg-[#F2F2F2]
          rounded-t-[30px]
          px-8
          pt-10
          pb-24
          flex
          flex-col
          items-center
        "
      >

        {/* Subtitle */}
        <p className="text-gray-500 text-sm text-center max-w-[320px] leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore.
        </p>

        {/* Fingerprint */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.4, 1, 0.4],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="mt-16"
        >
          <Fingerprint size={240} color="#EB4A1D" strokeWidth={1.5} />
        </motion.div>

        {/* Buttons */}
        <div className="flex gap-4 mt-12 w-full justify-center">

          <button
            onClick={() => navigate("/signup")}
            className="
              w-[155px]
              h-[35px]
              rounded-full
              bg-[#F7D4C8]
              text-[#EB4A1D]
              font-medium
            "
          >
            Skip
          </button>

          <button
            onClick={() => navigate("/login")}
            className="
              w-[155px]
              h-[35px]
              rounded-full
              bg-[#EB4A1D]
              text-white
              font-medium
            "
          >
            Continue
          </button>

        </div>
      </motion.div>

      {/* Bottom Navigation */}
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