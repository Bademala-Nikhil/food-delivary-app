import FoodTabs from "./FoodTabs";
import drink1 from "../assets/drink1.png";
import drink2 from "../assets/drink2.png";

export default function Drinks() {
  const items = [
    {
      image: drink1,
      name: "Mojito",
      price: "$15.00",
    },
    {
      image: drink2,
      name: "Iced Coffee",
      price: "$12.99",
    },
  ];

  return <FoodTabs title="drinks" items={items} />;
}