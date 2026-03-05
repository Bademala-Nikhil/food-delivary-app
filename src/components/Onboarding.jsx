import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ClipboardList,
  CreditCard,
  Bike,
} from "lucide-react";
import TopBar from "./TopBar";

import img1 from "../assets/pizza.png";
import img2 from "../assets/icecream.png";
import img3 from "../assets/coffee.png";

export default function Onboarding() {
  const navigate = useNavigate();

  const slides = [
    {
      title: "Order For Food",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
      image: img1,
      icon: ClipboardList,
      button: "Next",
    },
    {
      title: "Easy Payment",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
      image: img2,
      icon: CreditCard,
      button: "Next",
    },
    {
      title: "Fast Delivery",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.",
      image: img3,
      icon: Bike,
      button: "Get Started",
    },
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    if (index === 2) {
      navigate("/welcome");
    } else {
      setIndex(index + 1);
    }
  };

  const Icon = slides[index].icon;

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] relative overflow-hidden">

      {/* Mobile TopBar */}
      <div className="md:hidden absolute top-0 w-full z-20">
        <TopBar />
      </div>

      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.img
          key={slides[index].image}
          src={slides[index].image}
          alt=""
          className="w-full h-screen object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />
      </AnimatePresence>

      {/* Skip */}
      <button
        onClick={() => navigate("/welcome")}
        className="absolute top-14 right-6 text-[#EB4A1D] font-semibold z-20"
      >
        Skip
      </button>

      {/* Bottom Card */}
      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        className="
          absolute
          bottom-0
          w-full
          bg-[#F2F2F2]
          rounded-t-[30px]
          px-8
          py-8
          text-center
        "
      >
        <Icon size={36} className="mx-auto text-[#EB4A1D]" />

        <h2 className="text-[#EB4A1D] text-3xl font-bold mt-4">
          {slides[index].title}
        </h2>

        <p className="text-gray-700 text-sm mt-4 max-w-[280px] mx-auto">
          {slides[index].text}
        </p>

        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-6">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-6 h-1 rounded-full ${
                i === index ? "bg-[#EB4A1D]" : "bg-[#E6D9A5]"
              }`}
            />
          ))}
        </div>

        {/* Button */}
        <button
          onClick={nextSlide}
          className="
            mt-8
            w-[133px]
            h-[36px]
            bg-[#EB4A1D]
            text-white
            rounded-full
          "
        >
          {slides[index].button}
        </button>
      </motion.div>
    </div>
  );
}