const OrderCheckout = ({ orders }) => {
  return (
    <div className="orderCheckout">
      <div>
        {orders.map((order, index) => (
          <div key={index}>
            <p>
              {order.size}" - {order.toppings1} {order.toppings2} Pizza -{" "}
              {order.crust} Crust
            </p>
            <p>${order.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderCheckout;
