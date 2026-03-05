import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
  FileText,
  CheckCircle,
} from "lucide-react";
import { useState } from "react";
import TopBar from "./TopBar";

import shake from "../assets/shake.png";
import burger from "../assets/burger.png";
import coffee from "../assets/coffee.png";
import cake from "../assets/cake.png";

export default function MyOrders() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("active");

  const completedOrders = [
    {
      image: shake,
      name: "Chicken Curry",
      price: "$50.00",
      time: "29 Nov, 01:20 pm",
      items: "2 items",
    },
    {
      image: burger,
      name: "Bean and Vegetable Burger",
      price: "$50.00",
      time: "10 Nov, 06:05 pm",
      items: "2 items",
    },
    {
      image: coffee,
      name: "Coffee Latte",
      price: "$8.00",
      time: "10 Nov, 08:30 am",
      items: "1 item",
    },
    {
      image: cake,
      name: "Strawberry Cheesecake",
      price: "$22.00",
      time: "03 Oct, 03:40 pm",
      items: "2 items",
    },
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
          My Orders
        </h1>
      </div>

      {/* Main */}
      <motion.div
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-6 pt-8 pb-24 overflow-y-auto"
      >

        {/* Tabs */}
        <div className="flex gap-3 flex-wrap">

          {["active", "completed", "cancelled"].map((item) => (
            <button
              key={item}
              onClick={() => setTab(item)}
              className={`px-6 h-[30px] rounded-full text-sm ${
                tab === item
                  ? "bg-[#EB4A1D] text-white"
                  : "bg-[#F7D6C9] text-[#EB4A1D]"
              }`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          ))}
        </div>

        {/* ACTIVE */}
        {tab === "active" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8"
          >
            <div className="flex gap-4 border-t border-[#E4B8A6] pt-4">

              <img
                src={shake}
                className="w-[72px] h-[108px] rounded-[15px] object-cover"
              />

              <div className="flex-1">

                <div className="flex justify-between">
                  <div>
                    <h2 className="text-[#3C2B2B] text-lg font-medium">
                      Strawberry shake
                    </h2>

                    <p className="text-gray-500 text-sm">
                      29 Nov, 01:20 pm
                    </p>
                  </div>

                  <div className="text-right">
                    <h3 className="text-[#EB4A1D] text-xl">
                      $20.00
                    </h3>

                    <p className="text-gray-500 text-sm">
                      2 items
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 mt-3">

                  <button
                    onClick={() => navigate("/cancel-order")}
                    className="px-4 h-[28px] rounded-full bg-[#EB4A1D] text-white text-sm"
                  >
                    Cancel Order
                  </button>

                  <button className="px-4 h-[28px] rounded-full bg-[#F7D6C9] text-[#EB4A1D] text-sm">
                    Track Driver
                  </button>

                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* COMPLETED */}
        {tab === "completed" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 space-y-4"
          >

            {completedOrders.map((item, i) => (
              <div
                key={i}
                className="border-b border-[#E4B8A6] pb-4"
              >

                <div className="flex gap-4">

                  <img
                    src={item.image}
                    className="w-[72px] h-[108px] rounded-[15px] object-cover"
                  />

                  <div className="flex-1">

                    <div className="flex justify-between">

                      <div>
                        <h2 className="text-[#3C2B2B] text-lg font-medium">
                          {item.name}
                        </h2>

                        <p className="text-gray-500 text-sm mt-1">
                          {item.time}
                        </p>

                        <div className="flex items-center gap-1 text-[#EB4A1D] text-xs mt-1">
                          <CheckCircle size={12} />
                          Order delivered
                        </div>
                      </div>

                      <div className="text-right">
                        <h3 className="text-[#EB4A1D] text-xl">
                          {item.price}
                        </h3>

                        <p className="text-gray-500 text-sm mt-1">
                          {item.items}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-3">

                      <button
                        onClick={() => navigate("/leave-review")}
                        className="px-4 h-[28px] rounded-full bg-[#EB4A1D] text-white text-sm"
                      >
                        Leave a review
                      </button>

                      <button className="px-4 h-[28px] rounded-full bg-[#F7D6C9] text-[#EB4A1D] text-sm">
                        Order Again
                      </button>

                    </div>
                  </div>
                </div>
              </div>
            ))}

          </motion.div>
        )}

        {/* CANCELLED */}
        {tab === "cancelled" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center h-[70%]"
          >

            <FileText size={150} color="#F3CFC0" />

            <h2 className="text-[#EB4A1D] text-3xl text-center mt-8">
              No cancelled orders
            </h2>

          </motion.div>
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