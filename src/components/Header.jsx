import React, { useContext } from "react";
import { Link } from "react-router-dom";
import img from "../assets/react.svg";
import useShop, { ShopContext } from "../ShopContext";
import { PiShoppingCartSimpleBold } from "react-icons/pi";

const Header = () => {
  const { products } = useShop();
  return (
    <div className="fixed top-0 left-0 right-0 bg-white bg-opacity-60 backdrop-blur-md shadow z-10">
      <div className="max-w-4xl mx-auto flex justify-between items-center p-4">
        <Link to="/" className="text-xl font-semibold text-gray-700">
          Logo
        </Link>
        <ul className="flex space-x-8 text-gray-700">
          <Link to="/" className="hover:text-pink-600">
            Home
          </Link>
          <Link to="/products" className="hover:text-pink-600">
            Products
          </Link>
          <Link to="/about" className="hover:text-pink-600">
            About
          </Link>
          <Link to="/contact" className="hover:text-pink-600">
            Contact
          </Link>
          <div className="relative">
            <Link to="/cart" className="hover:text-pink-600">
              <PiShoppingCartSimpleBold className="w-7 h-7" />

              <span className="absolute -top-3 -right-1 bg-pink-600 text-white rounded-full text-xs w-4 h-4 flex items-center justify-center">
                {products.length}
              </span>
            </Link>
          </div>
        </ul>
      </div>
    </div>
  );
};

export default Header;
