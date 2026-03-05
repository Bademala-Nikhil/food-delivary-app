import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Home,
  UtensilsCrossed,
  ClipboardList,
  Headphones,
} from "lucide-react";

import burger from "../assets/burger.png";
import salad from "../assets/salad.png";
import pizza from "../assets/pizza.png";
import dessert from "../assets/dessart.png";
import shake from "../assets/shake.png";

export default function Favorites() {
  const navigate = useNavigate();

  const items = [
    { image: salad, name: "Chicken Curry" },
    { image: burger, name: "Chicken Burger" },
    { image: pizza, name: "Broccoli Lasagna" },
    { image: dessert, name: "Mexican Appetizer" },
    { image: shake, name: "Chicken Wings" },
    { image: shake, name: "Milk Shake" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-center relative pt-8 pb-6">

        <button
          onClick={() => navigate(-1)}
          className="absolute left-6"
        >
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-white text-2xl font-semibold">
          Favorites
        </h1>
      </div>

      {/* Main */}
      <motion.div
        initial={{ y: 120 }}
        animate={{ y: 0 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-6 pt-8 pb-24"
      >
        <h2 className="text-[#EB4A1D] text-xl font-medium text-center mb-8">
          It's time to buy your favorite dish.
        </h2>

        <div className="grid grid-cols-2 gap-4">

          {items.map((item, i) => (
            <motion.div
              whileHover={{ scale: 1.03 }}
              key={i}
              className="text-center"
            >
              <div className="relative">
                <img
                  src={item.image}
                  className="w-full h-[141px] rounded-[20px] object-cover"
                />

                <div className="absolute top-2 right-2 bg-white rounded-full p-1">
                  <Heart size={14} fill="#EB4A1D" color="#EB4A1D" />
                </div>
              </div>

              <h3 className="text-[#EB4A1D] text-lg font-medium mt-3">
                {item.name}
              </h3>

              <p className="text-xs text-gray-500 leading-tight mt-1">
                Lorem ipsum dolor sit amet, consectetur.
              </p>
            </motion.div>
          ))}

        </div>
      </motion.div>

      {/* Bottom Nav */}
      <div className="h-[61px] bg-[#EB4A1D] rounded-t-[30px] flex justify-around items-center">

        <Home
          color="white"
          size={22}
          className="cursor-pointer"
          onClick={() => navigate("/home")}
        />

        <UtensilsCrossed
          color="white"
          size={22}
          className="cursor-pointer"
          onClick={() => navigate("/snacks")}
        />

        <Heart color="white" size={22} />

        <ClipboardList
          color="white"
          size={22}
          className="cursor-pointer"
          onClick={() => navigate("/orders")}
        />

        <Headphones color="white" size={22} />
      </div>
    </div>
  );
}