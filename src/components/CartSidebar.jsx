import { motion } from "framer-motion";
import {
  ShoppingCart,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import shake from "../assets/shake.png";
import pizza from "../assets/pizza.png";

export default function CartSidebar({ open, setOpen, filled, setFilled }) {
  const navigate = useNavigate();

  return (
    <>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/20 z-40"
        />
      )}

      <motion.div
        initial={{ x: 400 }}
        animate={{ x: open ? 0 : 400 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="fixed top-0 right-0 h-full w-[85%] sm:w-[330px] bg-[#EB4A1D] rounded-l-[40px] z-50 px-8 py-10"
      >
        <div className="flex items-center gap-4 mt-8">
          <div className="w-[42px] h-[42px] bg-white rounded-full flex items-center justify-center">
            <ShoppingCart size={20} color="#EB4A1D" />
          </div>

          <h2 className="text-white text-3xl font-semibold">
            Cart
          </h2>
        </div>

        <div className="border-b border-[#F7A98A] mt-8 mb-8" />

        {!filled ? (
          <div className="flex flex-col items-center justify-center h-[70%]">
            <h3 className="text-white text-2xl mb-12">
              Your cart is empty
            </h3>

            <button
              onClick={() => setFilled(true)}
              className="w-[140px] h-[140px] rounded-full border-4 border-[#F7D6C9] flex items-center justify-center"
            >
              <Plus size={60} color="#F7D6C9" />
            </button>

            <p className="text-white text-3xl font-bold text-center mt-10">
              Want To Add Something?
            </p>
          </div>
        ) : (
          <>
            <h3 className="text-white text-xl mb-6">
              You have 2 items in the cart
            </h3>

            {[shake, pizza].map((img, i) => (
              <div key={i} className="flex gap-4 mb-6 border-b border-[#F7A98A] pb-4">
                <img src={img} className="w-[72px] h-[72px] rounded-[15px]" />

                <div className="flex-1 text-white">
                  <h3>{i === 0 ? "Strawberry Shake" : "Broccoli Lasagna"}</h3>
                  <p>${i === 0 ? "20.00" : "12.00"}</p>
                </div>
              </div>
            ))}

            <div className="text-white space-y-3 mt-8">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>$32.00</span>
              </div>

              <div className="flex justify-between">
                <span>Tax and Fees</span>
                <span>$5.00</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery</span>
                <span>$3.00</span>
              </div>

              <div className="border-b border-dashed border-[#F7D6C9]" />

              <div className="flex justify-between text-2xl">
                <span>Total</span>
                <span>$40.00</span>
              </div>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-[160px] h-[40px] rounded-full bg-[#E7C35A] text-[#EB4A1D] mx-auto block mt-12"
            >
              Checkout
            </button>
          </>
        )}
      </motion.div>
    </>
  );
}