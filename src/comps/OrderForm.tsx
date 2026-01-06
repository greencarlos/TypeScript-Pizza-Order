import OrderCheckout from "./OrderCheckout";
import { useState } from "react";
import { toppingOptions, sizePrices } from "../data";

const OrderForm = ({ orders, setOrders }) => {
  const [toppings1, setToppings1] = useState<string>("");
  const [toppings2, setToppings2] = useState<string>("");
  const [size, setSize] = useState<number>(0);
  const [crust, setCrust] = useState<string>("");

  const handleOrder = (e) => {
    e.preventDefault();

    const newOrder = {
      id: Date.now,
      toppings1: toppings1,
      toppings2: toppings2,
      size: size,
      crust: crust,
      price: sizePrices[size],
    };

    setOrders([...orders, newOrder]);
    setCrust("");
    setToppings1("");
    setToppings2("");
    setSize(0);
  };

  return (
    <form className="orderForm" onSubmit={handleOrder}>
      Topping 1:
      <select
        name="toppings1"
        id="toppings1"
        value={toppings1}
        onChange={(e) => setToppings1(e.target.value)}
      >
        {toppingOptions.map((topping, index) => (
          <option key={index} value={topping}>
            {topping}
          </option>
        ))}
      </select>
      Topping 2:
      <select
        name="toppings2"
        id="toppings2"
        value={toppings2}
        onChange={(e) => setToppings2(e.target.value)}
      >
        {toppingOptions.map((topping, index) => (
          <option key={index} value={topping}>
            {topping}
          </option>
        ))}
      </select>
      <label htmlFor="crust">Crust:</label>
      <select
        id="crust"
        value={crust}
        onChange={(e) => setCrust(e.target.value)}
      >
        <option value=""></option>
        <option value="Thin">Thin Crust</option>
        <option value="Regular">Regular Crust</option>
        <option value="Deep">Deep Dish</option>
      </select>
      <label htmlFor="size">Size:</label>
      <select id="size" value={size} onChange={(e) => setSize(+e.target.value)}>
        <option value={12}>12"</option>
        <option value={14}>14"</option>
        <option value={16}>16"</option>
        <option value={18}>18"</option>
        <option value={20}>20"</option>
      </select>
      <button type="submit" className="orderButton">
        Add to Order
      </button>
    </form>
  );
};

export default OrderForm;
