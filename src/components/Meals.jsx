import FoodTabs from "./FoodTabs";
import burger from "../assets/burger.png";
import prawn from "../assets/pawen.png";

export default function Meal() {
  const items = [
    {
      image: burger,
      name: "Chicken Burger",
      price: "$15.00",
    },
    {
      image: prawn,
      name: "Fresh Meal",
      price: "$12.99",
    },
  ];

  return <FoodTabs title="meal" items={items} />;
}