import React, { use, useState } from "react";
import States from "./States";
import Cards from "./Cards";
import CookingCard from "./CookingCard";
import ReadyCard from "./ReadyCard";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const OrderContainer = ({ promise }) => {
  const data = use(promise);

 const [orders, setOrders] = useState(data)
  const [cooking, setCooking] = useState([]);
  const [readyItems, setReadyItems] = useState([]);

  const handleOrder = (order) => {
    const isExst = cooking.find((card) => card.id == order.id);
    if (isExst) {
      toast.warning("⚠️ Already cooked!");
      return;
    }
    const newOrders = [...cooking, order];
    setCooking(newOrders);
    toast.success(`🍳 ${order.order_title} is now cooking!`);
  };


  const handleCooking =(order) =>{
    order.CookedAt = new Date().toLocaleTimeString('en-US', {
        hour:'numeric',
        minute: '2-digit',
        hour12:true
    });
    const newCooked = [...readyItems, order];
    setReadyItems(newCooked)

  const remaining = cooking.filter((item) => item.id !== order.id) 
  setCooking(remaining);

  const remainingCooked = orders.filter( item => item.id !== order.id );
  setOrders(remainingCooked);
    toast.info(`✅ ${order.order_title} is ready to serve!`);
  }



  return (
 
     
    <div>
      <States cookingTotal={cooking.length}
       order={orders.length}
       readyTotol ={readyItems.length}
       ></States>

      <section className="container mx-auto py-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <h2 className="font-bold text-4xl">Current Orders</h2>

          <div className="space-y-5">
            {orders.map((order) => (
              <Cards
                handleOrder={handleOrder}
                key={order.id}
                order={order}
              ></Cards>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-bold text-4xl">Cooking</h2>

          <div className="space-y-5 shadow rounded-b-2xl p-10">
            {cooking.map((order) => (
              <CookingCard handleCooking={handleCooking} key={order.id} order={order}></CookingCard>
            ))}
          </div>
          <h2 className="font-bold text-4xl">Ready to Serve</h2>

          <div className="shadow p-10 space-y-5">
            {
                readyItems.map(order => <ReadyCard key={order.id} order={order}></ReadyCard>)
            }
          </div>
        </div>
      </section>

      <ToastContainer position="top-center" autoClose={3000} />

    </div>
  );
};

export default OrderContainer;
