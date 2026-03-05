import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Camera,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
} from "lucide-react";
import TopBar from "./TopBar";
import profile from "../assets/profile.png";

export default function MyProfile() {
  const navigate = useNavigate();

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
          My profile
        </h1>
      </div>

      {/* Main Section */}
      <motion.div
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
      >

        {/* Profile Image */}
        <div className="flex justify-center relative">

          <div className="relative">

            <img
              src={profile}
              className="w-[127px] h-[127px] rounded-[20px] object-cover"
            />

            <div className="absolute bottom-1 right-1 w-[32px] h-[32px] bg-[#EB4A1D] rounded-full flex items-center justify-center">
              <Camera size={16} color="white" />
            </div>

          </div>
        </div>

        {/* Full Name */}
        <div className="mt-10">
          <label className="text-[#3C2B2B] font-medium">
            Full Name
          </label>

          <input
            defaultValue="John Smith"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-6 outline-none"
          />
        </div>

        {/* DOB */}
        <div className="mt-6">
          <label className="text-[#3C2B2B] font-medium">
            Date of Birth
          </label>

          <input
            defaultValue="09 / 10 /1991"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-6 outline-none"
          />
        </div>

        {/* Email */}
        <div className="mt-6">
          <label className="text-[#3C2B2B] font-medium">
            Email
          </label>

          <input
            defaultValue="johnsmith@example.com"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-6 outline-none"
          />
        </div>

        {/* Phone */}
        <div className="mt-6">
          <label className="text-[#3C2B2B] font-medium">
            Phone Number
          </label>

          <input
            defaultValue="+123 567 89000"
            className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-6 outline-none"
          />
        </div>

        {/* Update Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.03 }}
          onClick={() => navigate("/home")}
          className="w-[142px] h-[36px] bg-[#EB4A1D] text-white rounded-full mx-auto block mt-10"
        >
          Update Profile
        </motion.button>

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