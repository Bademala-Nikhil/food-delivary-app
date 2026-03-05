import { useNavigate } from "react-router-dom";
import {
  Sandwich,
  Soup,
  Leaf,
  IceCream,
  GlassWater,
  Home,
  UtensilsCrossed,
  Heart,
  ClipboardList,
  Headphones,
} from "lucide-react";

export default function FoodTabs({ title, items }) {
  const navigate = useNavigate();

  const tabs = [
    { name: "snacks", icon: Sandwich, path: "/snacks" },
    { name: "meal", icon: Soup, path: "/meal" },
    { name: "vegan", icon: Leaf, path: "/vegan" },
    { name: "dessert", icon: IceCream, path: "/dessert" },
    { name: "drinks", icon: GlassWater, path: "/drinks" },
  ];

  return (
    <div className="w-full min-h-screen bg-[#E7C35A]">
      <div className="bg-[#EB4A1D] rounded-t-[30px] mt-6 px-4 py-4 flex justify-between">
        {tabs.map((tab, i) => {
          const Icon = tab.icon;

          return (
            <div key={i} onClick={() => navigate(tab.path)} className="flex flex-col items-center cursor-pointer">
              <div className={`w-[52px] h-[52px] rounded-full flex items-center justify-center ${
                title === tab.name ? "bg-white" : "bg-[#E6D9A5]"
              }`}>
                <Icon size={20} color="#EB4A1D" />
              </div>

              <span className="text-xs mt-2 capitalize text-white">
                {tab.name}
              </span>
            </div>
          );
        })}
      </div>

      <div className="bg-[#F2F2F2] rounded-t-[30px] px-6 pt-6 pb-24">
        {items.map((item, i) => (
          <div key={i} onClick={() => navigate("/snack-details")} className="mb-6 cursor-pointer">
            <img src={item.image} className="w-full h-[174px] rounded-[36px] object-cover" />

            <div className="flex justify-between mt-3">
              <h2 className="text-2xl font-semibold">{item.name}</h2>
              <span className="text-[#EB4A1D]">{item.price}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 h-[61px] bg-[#EB4A1D] rounded-t-[30px] flex justify-around items-center">
        <Home color="white" onClick={() => navigate("/home")} />
        <UtensilsCrossed color="white" onClick={() => navigate("/snacks")} />
        <Heart color="white" onClick={() => navigate("/favorites")} />
        <ClipboardList color="white" />
        <Headphones color="white" />
      </div>
    </div>
  );
}