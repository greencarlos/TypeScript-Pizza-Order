import { useState } from "react";
import OrderForm from "./OrderForm";
import OrderCheckout from "./OrderCheckout";

const Order = () => {
  const [orders, setOrders] = useState<string[] | number[]>([]);

  return (
    <div className="main">
      <div>
        <h2>Place an Order</h2>
      </div>
      <div style={{ display: "flex", height: "100%" }}>
        <OrderForm orders={orders} setOrders={setOrders} />
        <OrderCheckout orders={orders} />
      </div>
    </div>
  );
};

export default Order;
