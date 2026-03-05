import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
  CreditCard,
  Apple,
  Play,
} from "lucide-react";
import { useState } from "react";
import TopBar from "./TopBar";

export default function PaymentMethods() {
  const navigate = useNavigate();
  const [addCard, setAddCard] = useState(false);
  const [selected, setSelected] = useState(0);

  const methods = [
    "**** *** *** 43",
    "Apple Play",
    "Paypal",
    "Google Play",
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
          {addCard ? "Add Card" : "Payment Methods"}
        </h1>
      </div>

      {/* Main */}
      <motion.div
        initial={{ y: 150 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
      >

        {!addCard ? (
          <>
            {/* Payment List */}
            <div className="space-y-6">

              {methods.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center py-2">

                    <div className="flex gap-4 items-center">

                      {i === 0 && <CreditCard size={28} color="#EB4A1D" />}
                      {i === 1 && <Apple size={28} color="#EB4A1D" />}
                      {i === 2 && (
                        <span className="text-[#EB4A1D] text-3xl font-bold">
                          P
                        </span>
                      )}
                      {i === 3 && <Play size={28} color="#EB4A1D" />}

                      <h2 className="text-[#3C2B2B] text-xl font-medium">
                        {item}
                      </h2>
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

            {/* Add New Card */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setAddCard(true)}
              className="w-[149px] h-[36px] rounded-full bg-[#F7D6C9] text-[#EB4A1D] mx-auto block mt-24"
            >
              Add New Card
            </motion.button>
          </>
        ) : (
          <>
            {/* Card Preview */}
            <div className="bg-[#EB4A1D] rounded-[20px] h-[180px] relative overflow-hidden">

              <div className="absolute inset-0 bg-[#E7C35A] clip-path-triangle" />

              <div className="relative p-6 text-[#3C2B2B]">

                <div className="flex justify-end">
                  <div className="w-12 h-4 border border-[#3C2B2B] rounded-sm" />
                </div>

                <h2 className="text-3xl mt-10">
                  000 000 000 00
                </h2>

                <div className="flex justify-between mt-6">
                  <div>
                    <p className="text-xs">Card Holder Name</p>
                    <h3 className="font-semibold">John Smith</h3>
                  </div>

                  <div>
                    <p className="text-xs">Expiry Date</p>
                    <h3 className="font-semibold">04/28</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Inputs */}
            <div className="mt-8">

              <label className="text-[#3C2B2B] font-medium">
                Card holder name
              </label>

              <input
                defaultValue="John Smith"
                className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-6 outline-none"
              />
            </div>

            <div className="mt-6">

              <label className="text-[#3C2B2B] font-medium">
                Card Number
              </label>

              <input
                defaultValue="000 000 000 00"
                className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-6 outline-none"
              />
            </div>

            <div className="flex gap-4 mt-6">

              <div className="flex-1">
                <label className="text-[#3C2B2B] font-medium">
                  Expiry Date
                </label>

                <input
                  defaultValue="04/28"
                  className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
                />
              </div>

              <div className="flex-1">
                <label className="text-[#3C2B2B] font-medium">
                  CVV
                </label>

                <input
                  defaultValue="0000"
                  className="mt-2 w-full h-[45px] bg-[#E6D9A5] rounded-[15px] px-4 outline-none"
                />
              </div>

            </div>

            {/* Save */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => navigate("/home")}
              className="w-[116px] h-[36px] bg-[#EB4A1D] text-white rounded-full mx-auto block mt-12"
            >
              Save Card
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