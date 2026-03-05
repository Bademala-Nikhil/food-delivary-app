import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Headphones,
  Globe,
  MessageCircle,
  Facebook,
  Instagram,
  ChevronDown,
  SlidersHorizontal,
  Search,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
} from "lucide-react";
import { useState } from "react";
import TopBar from "./TopBar";

export default function ContactUs() {
  const navigate = useNavigate();

  const [tab, setTab] = useState("contact");
  const [faqTab, setFaqTab] = useState("general");
  const [openFaq, setOpenFaq] = useState(0);

  const faqItems = [
    {
      q: "Lorem ipsum dolor sit amet?",
      a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent pellentesque congue lorem, vel tincidunt tortor placerat a.",
    },
    { q: "Lorem ipsum dolor sit amet?", a: "" },
    { q: "Lorem ipsum dolor sit amet?", a: "" },
    { q: "Lorem ipsum dolor sit amet?", a: "" },
    { q: "Lorem ipsum dolor sit amet?", a: "" },
  ];

  const contacts = [
    { icon: Headphones, text: "Customer service" },
    { icon: Globe, text: "Website" },
    { icon: MessageCircle, text: "Whatsapp" },
    { icon: Facebook, text: "Facebook" },
    { icon: Instagram, text: "Instagram" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#E7C35A] flex flex-col overflow-hidden">

      {/* Mobile TopBar */}
      <div className="md:hidden">
        <TopBar />
      </div>

      {/* Header */}
      <div className="flex items-center justify-center relative pt-6 pb-4">

        <button
          onClick={() => navigate(-1)}
          className="absolute left-6"
        >
          <ArrowLeft size={20} color="#EB4A1D" />
        </button>

        <div className="text-center">
          <h1 className="text-white text-2xl font-semibold">
            {tab === "contact" ? "Contact Us" : "Help & FAQs"}
          </h1>

          <p className="text-[#EB4A1D] text-sm">
            How Can We Help You?
          </p>
        </div>
      </div>

      {/* Main */}
      <motion.div
        initial={{ y: 120 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 bg-[#F2F2F2] rounded-t-[30px] px-8 pt-8 pb-24"
      >

        {/* Tabs */}
        <div className="flex gap-4">

          <button
            onClick={() => setTab("faq")}
            className={`flex-1 h-[36px] rounded-full ${
              tab === "faq"
                ? "bg-[#EB4A1D] text-white"
                : "bg-[#F7D6C9] text-[#EB4A1D]"
            }`}
          >
            FAQ
          </button>

          <button
            onClick={() => setTab("contact")}
            className={`flex-1 h-[36px] rounded-full ${
              tab === "contact"
                ? "bg-[#EB4A1D] text-white"
                : "bg-[#F7D6C9] text-[#EB4A1D]"
            }`}
          >
            Contact Us
          </button>

        </div>

        {/* CONTACT PAGE */}
        {tab === "contact" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 space-y-8"
          >

            {contacts.map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={i}
                  className="flex justify-between items-center"
                >
                  <div className="flex gap-4 items-center">

                    <Icon size={34} color="#EB4A1D" />

                    <span className="text-[#3C2B2B] text-xl font-medium">
                      {item.text}
                    </span>

                  </div>

                  <ChevronDown size={18} color="#EB4A1D" />
                </div>
              );
            })}
          </motion.div>
        )}

        {/* FAQ PAGE */}
        {tab === "faq" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6"
          >

            {/* FAQ mini tabs */}
            <div className="flex gap-3 mb-5">

              {["general", "account", "services"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFaqTab(item)}
                  className={`px-5 h-[30px] rounded-full text-sm ${
                    faqTab === item
                      ? "bg-[#EB4A1D] text-white"
                      : "bg-[#F7D6C9] text-[#EB4A1D]"
                  }`}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="flex items-center bg-white rounded-full px-4 h-[40px] mb-6">

              <Search size={16} color="#999" />

              <input
                placeholder="Search"
                className="ml-2 flex-1 outline-none bg-transparent"
              />

              <SlidersHorizontal size={18} color="#EB4A1D" />
            </div>

            {/* FAQ List */}
            <div className="space-y-4">

              {faqItems.map((item, i) => (
                <div key={i}>

                  <div
                    onClick={() => setOpenFaq(i)}
                    className="flex justify-between items-center cursor-pointer"
                  >
                    <h3 className="text-[#EB4A1D] text-lg font-medium">
                      {item.q}
                    </h3>

                    <ChevronDown size={18} color="#EB4A1D" />
                  </div>

                  {openFaq === i && item.a && (
                    <p className="text-sm text-[#666] mt-3 leading-relaxed">
                      {item.a}
                    </p>
                  )}

                  <div className="border-b border-[#E4B8A6] mt-3" />
                </div>
              ))}
            </div>
          </motion.div>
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