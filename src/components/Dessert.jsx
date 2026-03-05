import FoodTabs from "./FoodTabs";
import dessert1 from "../assets/dessart.png";
import dessert2 from "../assets/dessart.png";

export default function Dessert() {
  const items = [
    {
      image: dessert1,
      name: "Chocolate Brownie",
      price: "$15.00",
    },
    {
      image: dessert2,
      name: "Macarons",
      price: "$12.99",
    },
  ];

  return <FoodTabs title="dessert" items={items} />;
}