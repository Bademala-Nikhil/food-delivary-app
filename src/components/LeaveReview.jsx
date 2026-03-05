import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
  Star,
} from "lucide-react";
import { useState } from "react";
import TopBar from "./TopBar";
import shake from "../assets/shake.png";

export default function LeaveReview() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(0);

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
          Leave a Review
        </h1>
      </div>

      {/* Main Section */}
      <motion.div
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
      >

        {/* Product Image */}
        <div className="flex justify-center">

          <img
            src={shake}
            className="w-[157px] h-[157px] rounded-[25px] object-cover"
          />

        </div>

        {/* Product Name */}
        <h2 className="text-[#3C2B2B] text-2xl font-semibold text-center mt-6">
          Chicken Curry
        </h2>

        {/* Subtitle */}
        <p className="text-[#3C2B2B] text-center text-lg mt-4 leading-relaxed max-w-[320px] mx-auto">
          We'd love to know what you think of your dish.
        </p>

        {/* Stars */}
        <div className="flex justify-center gap-3 mt-8">

          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className="w-[34px] h-[34px] rounded-full flex items-center justify-center"
            >
              <Star
                size={28}
                fill={rating >= star ? "#EB4A1D" : "transparent"}
                color="#EB4A1D"
              />
            </button>
          ))}

        </div>

        {/* Comment Title */}
        <p className="text-[#3C2B2B] text-center text-xl mt-8">
          Leave us your comment!
        </p>

        {/* Textarea */}
        <textarea
          placeholder="Write Review..."
          className="mt-6 w-full h-[95px] bg-[#E6D9A5] rounded-[20px] p-4 outline-none resize-none"
        />

        {/* Buttons */}
        <div className="flex gap-4 mt-8">

          <button
            onClick={() => navigate(-1)}
            className="flex-1 h-[40px] rounded-full bg-[#F7D6C9] text-[#EB4A1D]"
          >
            Cancel
          </button>

          <button
            className="flex-1 h-[40px] rounded-full bg-[#EB4A1D] text-white"
          >
            Submit
          </button>

        </div>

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