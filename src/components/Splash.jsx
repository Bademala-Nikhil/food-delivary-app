import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../assets/yumquick-logo.png";
import TopBar from "./TopBar";

export default function Splash() {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/onboarding")}
      className="w-full min-h-screen bg-[#E7C35A] flex flex-col items-center justify-center cursor-pointer"
    >
      <div className="md:hidden absolute top-0 w-full">
        <TopBar />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <motion.img
          src={logo}
          alt="logo"
          className="w-[180px] md:w-[220px]"
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />

        <h1 className="mt-4 text-3xl font-bold">
          <span className="text-[#FF5A2C]">YUM</span>
          <span className="text-white">QUICK</span>
        </h1>
      </motion.div>
    </div>
  );
}