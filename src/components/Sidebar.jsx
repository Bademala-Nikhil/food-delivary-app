import { motion } from "framer-motion";
import {
  ShoppingBag,
  User,
  MapPin,
  CreditCard,
  Phone,
  MessageCircle,
  Settings,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import profile from "../assets/profile.png";

export default function Sidebar({ open, setOpen }) {
  const navigate = useNavigate();

  const menu = [
    {
      icon: ShoppingBag,
      text: "My Orders",
      path: "/orders",
    },
    {
      icon: User,
      text: "My Profile",
      path: "/profile",
    },
    {
      icon: MapPin,
      text: "Delivery Address",
      path: "/address",
    },
    {
      icon: CreditCard,
      text: "Payment Methods",
      path: "/payment",
    },
    {
      icon: Phone,
      text: "Contact Us",
      path: "/contact",
    },
    {
      icon: MessageCircle,
      text: "Help & FAQs",
      path: "/help",
    },
    {
      icon: Settings,
      text: "Settings",
      path: "/settings",
    },
  ];

  return (
    <>
      {/* Overlay */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/20 z-40"
        />
      )}

      {/* Sidebar */}
      <motion.div
        initial={{ x: 400 }}
        animate={{ x: open ? 0 : 400 }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 18,
        }}
        className="
          fixed
          top-0
          right-0
          h-full
          w-[85%]
          sm:w-[360px]
          bg-[#EB4A1D]
          rounded-l-[40px]
          z-50
          flex
          flex-col
          px-8
          py-10
        "
      >

        {/* Profile */}
        <div className="flex items-center gap-4 mt-8">

          <img
            src={profile}
            alt="profile"
            className="w-[50px] h-[50px] rounded-full object-cover"
          />

          <div>
            <h2 className="text-white text-3xl font-medium">
              John Smith
            </h2>

            <p className="text-[#FFE5B9] text-sm">
              Loremipsum@email.com
            </p>
          </div>
        </div>

        {/* Menu */}
        <div
          className="
            mt-10
            flex-1
            overflow-y-auto
            scroll-smooth
            pr-1
          "
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >

          <style>
            {`
              div::-webkit-scrollbar {
                display: none;
              }
            `}
          </style>

          <div className="space-y-4">

            {menu.map((item, i) => {
              const Icon = item.icon;

              return (
                <div key={i}>
                  <div
                    onClick={() => {
                      setOpen(false);
                      navigate(item.path);
                    }}
                    className="flex items-center gap-6 py-3 cursor-pointer"
                  >

                    <div className="w-[42px] h-[42px] bg-white rounded-[14px] flex items-center justify-center">
                      <Icon size={20} color="#EB4A1D" />
                    </div>

                    <span className="text-white text-2xl">
                      {item.text}
                    </span>

                  </div>

                  <div className="border-b border-[#F7A98A]" />
                </div>
              );
            })}

          </div>
        </div>

        {/* Logout Fixed Bottom */}
        <div className="pt-6 border-t border-[#F7A98A] mt-auto">

          <div
            onClick={() => {
              setOpen(false);
              navigate("/login");
            }}
            className="flex items-center gap-6 py-3 cursor-pointer"
          >

            <div className="w-[42px] h-[42px] bg-white rounded-[14px] flex items-center justify-center">
              <LogOut size={20} color="#EB4A1D" />
            </div>

            <span className="text-white text-2xl">
              Log Out
            </span>

          </div>
        </div>

      </motion.div>
    </>
  );
}