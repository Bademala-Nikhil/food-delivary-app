import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Fingerprint,
  Home,
  Heart,
  ClipboardList,
  Headphones,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import TopBar from "./TopBar";

export default function Login() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col relative overflow-hidden">

      <div className="md:hidden">
        <TopBar />
      </div>

      <div className="flex items-center justify-center relative pt-6 pb-6">
        <button onClick={() => navigate(-1)} className="absolute left-6">
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-white text-2xl font-semibold">Log In</h1>
      </div>

      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
      >
        <h2 className="text-[#3C2B2B] text-xl font-semibold">Welcome</h2>

        <p className="text-gray-500 text-sm mt-2 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <div className="mt-8">
          <label className="text-[#3C2B2B] font-medium">
            Email or Mobile Number
          </label>

          <input
            type="text"
            placeholder="example@example.com"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[13px] px-4 outline-none"
          />
        </div>

        <div className="mt-6">
          <label className="text-[#3C2B2B] font-medium">Password</label>

          <div className="relative mt-2">
            <input
              type={show ? "text" : "password"}
              placeholder="************"
              className="w-full h-[45px] bg-[#E6D9A5] rounded-[13px] px-4 outline-none"
            />

            <button
              className="absolute right-4 top-3"
              onClick={() => setShow(!show)}
            >
              {show ? (
                <EyeOff size={18} color="#EB4A1D" />
              ) : (
                <Eye size={18} color="#EB4A1D" />
              )}
            </button>
          </div>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate("/home")}
          className="w-[207px] h-[45px] bg-[#EB4A1D] text-white rounded-full mx-auto block mt-8 font-semibold"
        >
          Log In
        </motion.button>

        <p className="text-center text-sm text-gray-500 mt-6">
          or sign up with
        </p>

        <div className="flex justify-center gap-6 mt-4">
          <div className="w-[34px] h-[34px] bg-[#FFD9C7] rounded-[13px] flex items-center justify-center">
            G
          </div>

          <div className="w-[34px] h-[34px] bg-[#FFD9C7] rounded-[13px] flex items-center justify-center">
            f
          </div>

          <div
            onClick={() => navigate("/fingerprint")}
            className="w-[34px] h-[34px] bg-[#FFD9C7] rounded-[13px] flex items-center justify-center cursor-pointer"
          >
            <Fingerprint size={18} color="#EB4A1D" />
          </div>
        </div>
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