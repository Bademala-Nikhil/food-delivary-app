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

export default function Signup() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col relative overflow-hidden">

      {/* Mobile Top Bar */}
      <div className="md:hidden">
        <TopBar />
      </div>

      {/* Header */}
      <div className="flex items-center justify-center relative pt-6 pb-6">
        <button onClick={() => navigate(-1)} className="absolute left-6">
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-white text-2xl font-semibold">
          New Account
        </h1>
      </div>

      {/* Form */}
      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
      >
        {/* Full Name */}
        <div>
          <label className="text-[#3C2B2B] font-medium">Full name</label>
          <input
            type="text"
            placeholder="example@example.com"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
          />
        </div>

        {/* Password */}
        <div className="mt-4">
          <label className="text-[#3C2B2B] font-medium">Password</label>

          <div className="relative mt-2">
            <input
              onFocus={() => navigate("/setpassword")}
              type={show ? "text" : "password"}
              placeholder="************"
              className="w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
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

        {/* Email */}
        <div className="mt-4">
          <label className="text-[#3C2B2B] font-medium">Email</label>
          <input
            type="email"
            placeholder="example@example.com"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
          />
        </div>

        {/* Mobile */}
        <div className="mt-4">
          <label className="text-[#3C2B2B] font-medium">Mobile Number</label>
          <input
            type="text"
            placeholder="+ 123 456 789"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
          />
        </div>

        {/* DOB */}
        <div className="mt-4">
          <label className="text-[#3C2B2B] font-medium">Date of birth</label>
          <input
            type="text"
            placeholder="DD / MM / YYY"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
          />
        </div>

        {/* Terms */}
        <p className="text-center text-[11px] text-gray-500 mt-6 leading-relaxed">
          By continuing, you agree to <br />
          <span className="text-[#EB4A1D]">Terms of Use</span> and{" "}
          <span className="text-[#EB4A1D]">Privacy Policy.</span>
        </p>

        {/* Signup Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate("/login")}
          className="w-[207px] h-[45px] bg-[#EB4A1D] text-white rounded-full mx-auto block mt-6 font-semibold"
        >
          Sign Up
        </motion.button>

        {/* Social */}
        <p className="text-center text-sm text-gray-500 mt-4">
          or sign up with
        </p>

        <div className="flex justify-center gap-6 mt-4">
          <div className="w-[34px] h-[34px] bg-[#FFD9C7] rounded-[13px] flex items-center justify-center cursor-pointer">
            G
          </div>

          <div className="w-[34px] h-[34px] bg-[#FFD9C7] rounded-[13px] flex items-center justify-center cursor-pointer">
            f
          </div>

          <div
            onClick={() => navigate("/fingerprint")}
            className="w-[34px] h-[34px] bg-[#FFD9C7] rounded-[13px] flex items-center justify-center cursor-pointer"
          >
            <Fingerprint size={18} color="#EB4A1D" />
          </div>
        </div>

        {/* Bottom Text */}
        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-[#EB4A1D] cursor-pointer"
          >
            Log in
          </span>
        </p>
      </motion.div>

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