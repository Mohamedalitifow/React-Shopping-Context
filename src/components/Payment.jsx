import React from "react";
import useShop from "../ShopContext";


const Payment = () => {
     const {total} = useShop();
  return (
    <div className="lg:w-3/3 ">
      <div className="border p-4 rounded-lg">
       <h2 className="text-2xl font-semibold mb-4">Choose Payment Method</h2>
       <div className="space-y-4">
          {/* card payment */}
           <label htmlFor="" className="flex items-center space-x-2">
            <input type="radio" name="payment" className="text-pink-600" />
            <span>Card Payment</span>
           </label>
          {/* Cash on delivery */}
            <label htmlFor="" className="flex items-center space-x-2">
            <input type="radio"  name="payment" className="text-pink-600" />
            <span>Cash on delivery</span>
           </label>
       </div>

       <div className="mt-6 border-t pt-6">
        <div className="flex justify-between items-center mb-4">
          <span className="font-semibold text-gray-500  text-lg">SubTotal:</span>
          <span className="text-2xl text-gray-500 font-bold">{total}</span>
        </div>
        
         <div className="flex justify-between items-center mb-4">
          <span className="font-semibold text-gray-500  text-lg">Total:</span>
          <span className="text-2xl text-gray-500  font-bold">{total}</span>
        </div>

        <div>
          <button className="w-full bg-pink-600 text-white p-3 rounded-lg font-semibold text-lg hover:bg-pink-700 transition duration-300">
            Proceed To Checkout
          </button>
        </div>

       </div>
      </div>
    </div>
  );
};

export default Payment;
