import { motion } from "framer-motion";
import {
  Bell,
  UtensilsCrossed,
  Heart,
  ShoppingBag,
  Bike,
} from "lucide-react";

export default function NotificationSidebar({ open, setOpen }) {
  const notifications = [
    {
      icon: UtensilsCrossed,
      text: "We have added a product you might like.",
    },
    {
      icon: Heart,
      text: "One of your favorite is on promotion.",
    },
    {
      icon: ShoppingBag,
      text: "Your order has been delivered",
    },
    {
      icon: Bike,
      text: "The delivery is on his way",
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
          sm:w-[330px]
          bg-[#EB4A1D]
          rounded-l-[40px]
          z-50
          px-8
          py-10
        "
      >

        {/* Header */}
        <div className="flex items-center gap-4 mt-10">

          <Bell size={28} color="white" />

          <h2 className="text-white text-3xl font-semibold">
            Notifications
          </h2>

        </div>

        <div className="border-b border-[#F7A98A] mt-8 mb-8" />

        {/* List */}
        <div className="space-y-8">

          {notifications.map((item, i) => {
            const Icon = item.icon;

            return (
              <div key={i}>
                <div className="flex gap-4 items-center">

                  <div className="w-[42px] h-[42px] bg-white rounded-[14px] flex items-center justify-center">
                    <Icon size={20} color="#EB4A1D" />
                  </div>

                  <p className="text-white text-lg leading-tight max-w-[180px]">
                    {item.text}
                  </p>

                </div>

                <div className="border-b border-[#F7A98A] mt-6" />
              </div>
            );
          })}
        </div>
      </motion.div>
    </>
  );
}