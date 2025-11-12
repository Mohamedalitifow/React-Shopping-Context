import React, { useContext } from "react";
import { FaTrash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Payment from "./Payment";
import useShop, { ShopContext } from "../ShopContext";
// import { GoTrash } from "react-icons/go";

const CartItems = () => {
  const { products, updateProductQuantity , removeFromCart} = useShop();
  console.log(products);
  return (
    <div className="flex flex-col lg:flex-row p-4 lg:p-8 space-y-6 lg:space-y-0 lg:space-x-6">
      {/* cart items here */}
      <div className="flex-1">
        <h2 className="text-2xl font-bold mb-4">
          {products.length > 0
            ? "Your Cart Items"
            : "Your cart is empty right now pleas go a head and add some "}
        </h2>

        {products.map((product) => (
          <div key={product.id} className="flex items-start space-x-4 mb-6">
            <img
              className="w-24 h-24 object-cover rounded-lg "
              src={product.thumbnail}
              alt={product.title}
            />
            {/* product info */}
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{product.title}</h3>
              <p className="text-gray-600">{product.description}</p>
              {/* price and quantity with remove */}
              <div className="flex justify-between items-center mt-2">
                {/* price and quantity */}
                <div className="flex space-x-2 items-center">
                  <p className=" text-lg font-bold mt-2 text-pink-500">
                    ${product.price}
                  </p>
                  <div className="flex items-center space-x-1">
                    <label
                      htmlFor="quantity"
                      className="mr-3 text-gray-800 font-medium"
                    >
                      Quantity:
                    </label>
                    <input
                      onChange={(event) =>
                        updateProductQuantity(product, event.target.value)
                      }
                      type="number"
                      id="quantity"
                      name="quantity"
                      min="1"
                      defaultValue={product.quantity}
                      className="w-16 border border-gray-300 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none rounded-md p-1 "
                    />
                  </div>
                </div>

                {/* remove button */}
                <button onClick={() => removeFromCart(product)} className="text-pink-500 hover:text-red-700 transition duration-300 ease-in-out " >
                  <FaTrash />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div>
        <Payment />
      </div>
    </div>
  );
};

export default CartItems;
