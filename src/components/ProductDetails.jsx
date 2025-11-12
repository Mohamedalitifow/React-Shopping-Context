import { useNavigate, useParams } from "react-router-dom";
import ProductDetailsSkeleton from "./ProductDetailsSkeleton";
import { useGetProductDetailByIdQuery } from "../features/api/productDetailApi";
import { useContext, useState } from "react";
import { MdAddShoppingCart } from "react-icons/md";
import { FaCartFlatbedSuitcase } from "react-icons/fa6";
import { ShopContext } from "../ShopContext";
const ProductDetails = () => {
  const { id } = useParams();
  const [mainImage, setMainImage] = useState(null);
  const Navigate = useNavigate();
const context = useContext(ShopContext)
  const {
    data: product,
    isLoading,
    isError,
  } = useGetProductDetailByIdQuery(id);

  if (isLoading) return <ProductDetailsSkeleton />;
  if (isError) return <p className="text-pink-500">Failed to load product.</p>;
  return (
    product && (
      <div className="p-4 md:p-8">
        <button
          onClick={() => Navigate(-1)}
          className="mb-4 bg-pink-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-pink-700
       transition-colors duration-400 "
        >
          ⭠ Go Back{" "}
        </button>
        <h1 className="text-xl font-bold mb-6">{product.title}</h1>

        <div className="md:flex pb-40 ">
          <div className="md:w-1/2 pr-4 mb-6 md:mb-0">
            <img
              className="w-full h-96 object-cover md:object-contain rounded-lg shadow-lg"
              src={mainImage || product.thumbnail}
              alt={product.title}
            />

            <div className="flex mt-4 space-x-2 overflow-x-auto ">
              {product.images.map((image, idx) => (
                <img
                  onClick={() => setMainImage(image)}
                  className="w-24 h-24 object-cover  rounded-lg shadow-md cursor-pointer"
                  key={idx}
                  src={image}
                  alt={product.title}
                />
              ))}
            </div>
          </div>
          {/* left side  */}
          <div className="md:w-1/2 pl-4">
            <p className="text-gray-600 mb-4">{product.description}</p>

            <div className="flex justify-between items-center mb-4">
              <span className="text-pink-600 text-2xl font-semibold">
                ${product.price}
              </span>
              <span className="text-sm text-gray-500 text-2xl font-semibold">
                {product.stock > 0
                  ? `${product.stock}  In Stock`
                  : `Out of Stock`}
              </span>
            </div>
            <div className="mt-4 text-xl font-bold mb-4">
              <span className="text-yellow-400">
                {"★".repeat(Math.round(product.rating))}
              </span>
              <span className="text-gray-300">
                {"★".repeat(Math.round(5 - product.rating))}
              </span>
            </div>
              
              {/* Add To Cart Button */}
              <button className="flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-pink-700 transition-colors duration-300" 
              
              onClick={() => context.addToCart(product)}>

                <MdAddShoppingCart className="text-lg" />
                Add To Cart
              </button>           
           
          </div>
        </div>
      </div>
    )
  );
};

export default ProductDetails;
