import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Home,
  UtensilsCrossed,
  ClipboardList,
  Headphones,
} from "lucide-react";

import snack1 from "../assets/snaks1.png";

export default function SnackDetails() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-8">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <h1 className="text-2xl font-semibold">
          Mexican Appetizer
        </h1>

        <Heart color="#EB4A1D" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-6 pt-6 pb-24 mt-6"
      >
        <img
          src={snack1}
          className="w-full h-[250px] rounded-[36px] object-cover"
        />

        <div className="flex justify-between items-center mt-6">
          <h2 className="text-[#EB4A1D] text-4xl font-bold">
            $50.00
          </h2>

          <div className="flex items-center gap-4">
            <Minus size={18} color="#EB4A1D" />
            <span>1</span>
            <Plus size={18} color="#EB4A1D" />
          </div>
        </div>

        <div className="border-b border-[#E4B8A6] mt-4" />

        <h3 className="mt-4 text-xl font-medium">
          Tortilla Chips With Toppins
        </h3>

        <p className="text-gray-500 mt-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <h3 className="mt-6 text-xl font-semibold">
          Toppings
        </h3>

        {[
          "Guacamole",
          "Jalapeños",
          "Ground Beef",
          "Pico de Gallo",
        ].map((item, i) => (
          <div
            key={i}
            className="flex justify-between border-b py-3 text-sm"
          >
            <span>{item}</span>
            <span>$2.99</span>
          </div>
        ))}

        <button
          onClick={() => navigate("/checkout")}
          className="w-[180px] h-[45px] bg-[#EB4A1D] rounded-full text-white mx-auto block mt-8"
        >
          Add to Cart
        </button>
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