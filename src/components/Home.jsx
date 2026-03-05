import { motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  ShoppingCart,
  Bell,
  User,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
  ChevronRight,
  Sandwich,
  Soup,
  Leaf,
  IceCream,
  GlassWater,
} from "lucide-react";

import TopBar from "./TopBar";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "./Sidebar";
import NotificationSidebar from "./NotificationSidebar";
import CartSidebar from "./CartSidebar";

import burger from "../assets/burger.png";
import pizza from "../assets/promo.png";
import dessert from "../assets/dessart.png";
import salad from "../assets/salad.png";
import promo from "../assets/pizza.png";
import roll from "../assets/roll.png";

export default function HomePage() {
  const navigate = useNavigate();

  const [openSidebar, setOpenSidebar] = useState(false);
  const [openNotification, setOpenNotification] = useState(false);
  const [openCart, setOpenCart] = useState(false);
  const [filledCart, setFilledCart] = useState(false);

  const categories = [
    { name: "Snacks", icon: Sandwich, path: "/snacks" },
    { name: "Meal", icon: Soup, path: "/meal" },
    { name: "Vegan", icon: Leaf, path: "/vegan" },
    { name: "Dessert", icon: IceCream, path: "/dessert" },
    { name: "Drinks", icon: GlassWater, path: "/drinks" },
  ];

  const bestSeller = [
    { image: burger, price: "$103.0" },
    { image: salad, price: "$50.0" },
    { image: pizza, price: "$12.99" },
    { image: dessert, price: "$8.20" },
  ];

  const recommend = [
    { image: burger, price: "$10.0" },
    { image: roll, price: "$25.0" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col relative overflow-hidden">

      {/* Mobile TopBar */}
      <div className="md:hidden">
        <TopBar />
      </div>

      {/* Header */}
      <div className="px-4 sm:px-6 pt-4">

        {/* Search + Icons */}
        <div className="flex items-center justify-between gap-2">

          {/* Search */}
          <div className="flex items-center bg-white rounded-full px-4 h-[34px] w-full max-w-[220px]">
            <Search size={16} color="#999" />
            <input
              placeholder="Search"
              className="ml-2 text-sm outline-none w-full bg-transparent"
            />
          </div>

          {/* Filter */}
          <div className="w-[34px] h-[34px] bg-white rounded-[10px] flex items-center justify-center cursor-pointer">
            <SlidersHorizontal size={16} color="#EB4A1D" />
          </div>

          {/* Cart */}
          <div
            onClick={() => setOpenCart(true)}
            className="w-[34px] h-[34px] bg-white rounded-[10px] flex items-center justify-center cursor-pointer"
          >
            <ShoppingCart size={16} color="#EB4A1D" />
          </div>

          {/* Notification */}
          <div
            onClick={() => setOpenNotification(true)}
            className="w-[34px] h-[34px] bg-white rounded-[10px] flex items-center justify-center cursor-pointer"
          >
            <Bell size={16} color="#EB4A1D" />
          </div>

          {/* Profile */}
          <div
            onClick={() => setOpenSidebar(true)}
            className="w-[34px] h-[34px] bg-white rounded-[10px] flex items-center justify-center cursor-pointer"
          >
            <User size={16} color="#EB4A1D" />
          </div>
        </div>

        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-white text-3xl sm:text-4xl font-bold mt-4">
            Good Morning
          </h1>

          <p className="text-[#EB4A1D] text-sm mt-1">
            Rise And Shine! It's Breakfast Time
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] mt-4 px-4 sm:px-6 pt-6 pb-24"
      >

        {/* Categories */}
        <div className="flex justify-between gap-2 overflow-x-auto scrollbar-hide">
          {categories.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={i}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center cursor-pointer min-w-[60px]"
              >
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  className="w-[52px] h-[52px] bg-[#E6D9A5] rounded-full flex items-center justify-center"
                >
                  <Icon size={22} color="#EB4A1D" />
                </motion.div>

                <span className="text-xs mt-2 text-center">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>

        <div className="border-b border-[#EB4A1D] my-4" />

        {/* Snacks Section */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-[#3C2B2B]">
            Snacks
          </h2>

          <div
            onClick={() => navigate("/snacks")}
            className="flex items-center text-[#EB4A1D] text-sm cursor-pointer"
          >
            View All <ChevronRight size={14} />
          </div>
        </div>

        {/* Snacks Cards */}
        <div className="flex gap-3 mt-4 overflow-x-auto scrollbar-hide">
          {bestSeller.map((item, i) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={i}
              onClick={() => navigate("/snack-details")}
              className="relative min-w-[80px] cursor-pointer"
            >
              <img
                src={item.image}
                alt=""
                className="w-[80px] h-[110px] rounded-[15px] object-cover"
              />

              <div className="absolute bottom-2 right-0 bg-[#EB4A1D] text-white text-xs px-2 rounded-l-full">
                {item.price}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Promo Banner */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-6 bg-[#EB4A1D] rounded-[20px] flex overflow-hidden h-[128px]"
        >
          <div className="flex-1 p-4 text-white">
            <p className="text-lg font-medium leading-tight">
              Experience our delicious new dish
            </p>

            <h3 className="text-4xl font-bold mt-2">
              30% OFF
            </h3>
          </div>

          <img
            src={promo}
            alt=""
            className="w-[140px] object-cover"
          />
        </motion.div>

        {/* Recommend */}
        <h2 className="text-xl font-semibold text-[#3C2B2B] mt-6">
          Recommend
        </h2>

        <div className="flex gap-3 mt-4">
          {recommend.map((item, i) => (
            <motion.div
              whileHover={{ scale: 1.03 }}
              key={i}
              className="relative flex-1 cursor-pointer"
            >
              <img
                src={item.image}
                alt=""
                className="w-full h-[140px] rounded-[20px] object-cover"
              />

              <div className="absolute top-2 left-2 bg-white rounded-full px-2 text-xs">
                5.0 ⭐
              </div>

              <div className="absolute bottom-2 right-0 bg-[#EB4A1D] text-white text-xs px-2 rounded-l-full">
                {item.price}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Navigation */}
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

        <Heart
          color="white"
          size={22}
          className="cursor-pointer"
          onClick={() => navigate("/favorites")}
        />

        <ClipboardList
          color="white"
          size={22}
          className="cursor-pointer"
          onClick={() => navigate("/orders")}
        />

        <Headphones
          color="white"
          size={22}
          className="cursor-pointer"
          onClick={() => navigate("/contact")}
        />
      </div>

      {/* Sidebars */}
      <Sidebar open={openSidebar} setOpen={setOpenSidebar} />

      <NotificationSidebar
        open={openNotification}
        setOpen={setOpenNotification}
      />

      <CartSidebar
        open={openCart}
        setOpen={setOpenCart}
        filled={filledCart}
        setFilled={setFilledCart}
      />
    </div>
  );
}