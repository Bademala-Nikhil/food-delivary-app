import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Bell,
  KeyRound,
  User,
  ChevronDown,
  Eye,
  EyeOff,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
} from "lucide-react";
import { useState } from "react";
import TopBar from "./TopBar";

export default function Settings() {
  const navigate = useNavigate();

  const [page, setPage] = useState("main");
  const [show, setShow] = useState(false);

  const notifications = [
    "General Notification",
    "Sound",
    "Sound Call",
    "Vibrate",
    "Special Offers",
    "Payments",
    "Promo and discount",
    "Cashback",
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
          onClick={() => {
            if (page === "main") navigate(-1);
            else setPage("main");
          }}
          className="absolute left-6"
        >
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-white text-2xl font-semibold">
          {page === "main"
            ? "Settings"
            : page === "notification"
            ? "Notification Setting"
            : "Password Setting"}
        </h1>
      </div>

      {/* Main */}
      <motion.div
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
      >

        {/* SETTINGS MAIN */}
        {page === "main" && (
          <div className="space-y-10 mt-4">

            <div
              onClick={() => setPage("notification")}
              className="flex justify-between items-center cursor-pointer"
            >
              <div className="flex gap-5 items-center">
                <Bell size={30} color="#EB4A1D" />
                <span className="text-[#3C2B2B] text-xl font-medium">
                  Notification Setting
                </span>
              </div>

              <ChevronDown size={18} color="#EB4A1D" />
            </div>

            <div
              onClick={() => setPage("password")}
              className="flex justify-between items-center cursor-pointer"
            >
              <div className="flex gap-5 items-center">
                <KeyRound size={30} color="#EB4A1D" />
                <span className="text-[#3C2B2B] text-xl font-medium">
                  Password Setting
                </span>
              </div>

              <ChevronDown size={18} color="#EB4A1D" />
            </div>

            <div className="flex justify-between items-center cursor-pointer">
              <div className="flex gap-5 items-center">
                <User size={30} color="#EB4A1D" />
                <span className="text-[#3C2B2B] text-xl font-medium">
                  Delete Account
                </span>
              </div>

              <ChevronDown size={18} color="#EB4A1D" />
            </div>
          </div>
        )}

        {/* NOTIFICATION */}
        {page === "notification" && (
          <div className="space-y-8 mt-4">

            {notifications.map((item, i) => (
              <div
                key={i}
                className="flex justify-between items-center"
              >
                <span className="text-[#3C2B2B] text-xl font-medium">
                  {item}
                </span>

                <button
                  className={`w-8 h-5 rounded-full ${
                    i < 3 ? "bg-[#EB4A1D]" : "bg-[#F7D6C9]"
                  } flex items-center px-1`}
                >
                  <div className="w-3 h-3 rounded-full bg-white ml-auto" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* PASSWORD */}
        {page === "password" && (
          <div className="space-y-8 mt-4">

            {[
              "Current Password",
              "New Password",
              "Confirm New Password",
            ].map((item, i) => (
              <div key={i}>
                <label className="text-[#3C2B2B] text-xl font-medium">
                  {item}
                </label>

                <div className="relative mt-3">
                  <input
                    type={show ? "text" : "password"}
                    defaultValue="*************"
                    className="w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-6 outline-none"
                  />

                  <button
                    onClick={() => setShow(!show)}
                    className="absolute right-4 top-3"
                  >
                    {show ? (
                      <EyeOff size={18} color="#EB4A1D" />
                    ) : (
                      <Eye size={18} color="#EB4A1D" />
                    )}
                  </button>
                </div>

                {i === 0 && (
                  <p className="text-[#EB4A1D] text-sm text-right mt-2">
                    Forgot Password?
                  </p>
                )}
              </div>
            ))}

            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => navigate("/home")}
              className="w-[190px] h-[40px] bg-[#EB4A1D] text-white rounded-full mx-auto block mt-14"
            >
              Change Password
            </motion.button>
          </div>
        )}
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