import FoodTabs from "./FoodTabs";
import vegan1 from "../assets/vegan1.png";
import vegan2 from "../assets/vegan2.png";

export default function Vegan() {
  const items = [
    {
      image: vegan1,
      name: "Mushroom Risotto",
      price: "$15.00",
    },
    {
      image: vegan2,
      name: "Broccoli Lasagna",
      price: "$12.99",
    },
  ];

  return <FoodTabs title="vegan" items={items} />;
}