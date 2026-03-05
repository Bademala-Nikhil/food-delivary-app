import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../assets/yumquick-logo.png";
import TopBar from "./TopBar";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#EB4A1D] flex flex-col items-center justify-center text-center px-6">

      {/* Mobile Top Bar */}
      <div className="w-full md:hidden absolute top-0">
        <TopBar />
      </div>

      <motion.img
        src={logo}
        alt="logo"
        className="w-[160px] sm:w-[180px] md:w-[200px] lg:w-[220px] object-contain"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      />

      <motion.h1
        className="mt-6 text-3xl sm:text-4xl font-bold tracking-wide"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-[#F6C453]">YUM</span>
        <span className="text-white">QUICK</span>
      </motion.h1>

      <motion.p
        className="mt-4 text-white text-sm sm:text-base max-w-[320px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.
      </motion.p>

      <div className="mt-10 flex flex-col gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-[200px] h-[48px] bg-[#F6C453] rounded-full text-[#EB4A1D] font-semibold"
          onClick={() => navigate("/login")}
        >
          Log In
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-[200px] h-[48px] bg-[#E8DDB4] rounded-full text-[#EB4A1D] font-semibold"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </motion.button>
      </div>
    </div>
  );
}