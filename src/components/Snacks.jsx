import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  ShoppingBag,
  Bell,
  User,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
} from "lucide-react";

import snack1 from "../assets/snaks1.png";
import snack2 from "../assets/snacks2.png";

export default function Snacks() {
  const navigate = useNavigate();

  const items = [
    {
      name: "Mexican Appetizer",
      price: "$15.00",
      rating: "5.0",
      image: snack1,
    },
    {
      name: "Pork Skewer",
      price: "$12.99",
      rating: "4.0",
      image: snack2,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col">

      {/* Header */}
      <div className="px-6 pt-6">

        <div className="flex gap-2 items-center">
          <div className="flex-1 bg-white rounded-full px-4 h-[34px] flex items-center">
            <Search size={16} />
            <input
              placeholder="Search"
              className="ml-2 bg-transparent outline-none text-sm w-full"
            />
          </div>

          <div className="w-[34px] h-[34px] bg-white rounded-[10px] flex items-center justify-center">
            <SlidersHorizontal size={16} color="#EB4A1D" />
          </div>

          <div className="w-[34px] h-[34px] bg-white rounded-[10px] flex items-center justify-center">
            <ShoppingBag size={16} color="#EB4A1D" />
          </div>

          <div className="w-[34px] h-[34px] bg-white rounded-[10px] flex items-center justify-center">
            <Bell size={16} color="#EB4A1D" />
          </div>

          <div className="w-[34px] h-[34px] bg-white rounded-[10px] flex items-center justify-center">
            <User size={16} color="#EB4A1D" />
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-[#EB4A1D] rounded-t-[30px] mt-6 px-6 pt-6 pb-4">
        <div className="flex justify-between text-center text-sm text-[#3C2B2B]">
          {["Snacks", "Meal", "Vegan", "Dessert", "Drinks"].map((cat) => (
            <div key={cat}>
              <div className="w-[52px] h-[52px] bg-[#E6D9A5] rounded-full mx-auto" />
              <p className="mt-2 text-white">{cat}</p>
            </div>
          ))}
        </div>
      </div>

      {/* List */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-6 pt-6 pb-24"
      >
        {items.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            onClick={() => navigate("/snack-details")}
            className="cursor-pointer mb-8"
          >
            <img
              src={item.image}
              className="w-full h-[174px] rounded-[36px] object-cover"
            />

            <div className="flex justify-between mt-4">
              <div>
                <h2 className="text-[30px] font-semibold text-[#3C2B2B]">
                  {item.name}
                </h2>

                <p className="text-sm text-gray-500">
                  Tortilla Chips With Toppins
                </p>
              </div>

              <div className="text-right">
                <div className="bg-[#EB4A1D] text-white text-xs px-2 rounded-full inline-block">
                  {item.rating}
                </div>

                <p className="text-[#EB4A1D] text-2xl mt-2">
                  {item.price}
                </p>
              </div>
            </div>

            <div className="border-b mt-4 border-[#E4B8A6]" />
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Nav */}
      <div className="h-[61px] bg-[#EB4A1D] rounded-t-[30px] flex justify-around items-center">
        <Home
          color="white"
          size={22}
          className="cursor-pointer"
          onClick={() => navigate("/home")}
        />
        <UtensilsCrossed color="white" size={22} />
        <Heart color="white" size={22} />
        <ClipboardList color="white" size={22} />
        <Headphones color="white" size={22} />
      </div>
    </div>
  );
}