import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
  House,
} from "lucide-react";
import { useState } from "react";
import TopBar from "./TopBar";

export default function DeliveryAddress() {
  const navigate = useNavigate();
  const [addNew, setAddNew] = useState(false);
  const [selected, setSelected] = useState(0);

  const addresses = [
    "My home",
    "My Office",
    "Parent's House",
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
          {addNew ? "Add New Address" : "Delivery Address"}
        </h1>
      </div>

      {/* Main */}
      <motion.div
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
      >

        {!addNew ? (
          <>
            {/* Address List */}
            <div className="space-y-6">

              {addresses.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center py-2">

                    <div className="flex gap-4 items-center">

                      <House
                        size={28}
                        color="#EB4A1D"
                      />

                      <div>
                        <h2 className="text-[#3C2B2B] text-xl font-medium">
                          {item}
                        </h2>

                        <p className="text-gray-500 text-sm">
                          778 Locust View Drive Oakland, CA
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setSelected(i)}
                      className={`w-5 h-5 rounded-full border border-[#EB4A1D] ${
                        selected === i ? "bg-[#EB4A1D]" : ""
                      }`}
                    />

                  </div>

                  <div className="border-b border-[#E4B8A6]" />
                </div>
              ))}

            </div>

            {/* Add New Address */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setAddNew(true)}
              className="w-[149px] h-[36px] rounded-full bg-[#F7D6C9] text-[#EB4A1D] mx-auto block mt-24"
            >
              Add New Address
            </motion.button>
          </>
        ) : (
          <>
            {/* House Icon */}
            <div className="flex justify-center mt-4">

              <House
                size={76}
                color="#EB4A1D"
                strokeWidth={1.8}
              />

            </div>

            {/* Name */}
            <div className="mt-10">
              <label className="text-[#3C2B2B] font-medium">
                Name
              </label>

              <input
                defaultValue="Anna House"
                className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-6 outline-none"
              />
            </div>

            {/* Address */}
            <div className="mt-6">
              <label className="text-[#3C2B2B] font-medium">
                Address
              </label>

              <textarea
                defaultValue="778 Locust View Drive Oaklanda, CA"
                className="mt-2 w-full h-[65px] bg-[#E6D9A5] rounded-[15px] px-6 py-4 outline-none resize-none"
              />
            </div>

            {/* Apply */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => navigate("/home")}
              className="w-[116px] h-[36px] bg-[#EB4A1D] text-white rounded-full mx-auto block mt-24"
            >
              Apply
            </motion.button>
          </>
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