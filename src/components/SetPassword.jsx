import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Home,
  Heart,
  ClipboardList,
  Headphones,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import TopBar from "./TopBar";

export default function SetPassword() {
  const navigate = useNavigate();

  const [show1, setShow1] = useState(false);
  const [show2, setShow2] = useState(false);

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
          Set Password
        </h1>

      </div>

      {/* Form Section */}
      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="
          flex-1
          bg-[#F2F2F2]
          rounded-t-[30px]
          px-8
          pt-8
          pb-24
        "
      >

        {/* Subtitle */}
        <p className="text-gray-500 text-sm leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        {/* Password */}
        <div className="mt-10">
          <label className="text-[#3C2B2B] text-xl font-medium">
            Password
          </label>

          <div className="relative mt-3">
            <input
              type={show1 ? "text" : "password"}
              placeholder="************"
              className="w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
            />

            <button
              className="absolute right-4 top-3"
              onClick={() => setShow1(!show1)}
            >
              {show1 ? (
                <EyeOff size={18} color="#EB4A1D" />
              ) : (
                <Eye size={18} color="#EB4A1D" />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="mt-8">
          <label className="text-[#3C2B2B] text-xl font-medium">
            Confirm Password
          </label>

          <div className="relative mt-3">
            <input
              type={show2 ? "text" : "password"}
              placeholder="************"
              className="w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
            />

            <button
              className="absolute right-4 top-3"
              onClick={() => setShow2(!show2)}
            >
              {show2 ? (
                <EyeOff size={18} color="#EB4A1D" />
              ) : (
                <Eye size={18} color="#EB4A1D" />
              )}
            </button>
          </div>
        </div>

        {/* Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate("/signup")}
          className="
            w-[198px]
            h-[36px]
            bg-[#EB4A1D]
            text-white
            rounded-full
            mx-auto
            block
            mt-16
            font-medium
          "
        >
          Create New Password
        </motion.button>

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