import { useState, useEffect } from "react";
import { AiOutlineSearch } from "react-icons/ai";

import {
  useGetProductsQuery,
  useSearchProductsQuery,
} from "../features/api/productsApi";

import ProductItem from "./ProductItem";
import ProductLoadingSkeleton from "./ProductLoadingSkeleton";

const ProductsList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debounced, setDebounced] = useState("");

  // ✅ Fetch all products (default)
  const {
    data: allData,
    isLoading: loadingAll,
    isError,
  } = useGetProductsQuery();

  // ✅ Fetch search results (only when debounced has value)
  const {
    data: searchData,
    isLoading: loadingSearch,
  } = useSearchProductsQuery(debounced, {
    skip: debounced.trim().length === 0,
  });

  // ✅ Debounce user input (400ms)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(searchTerm), 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // ✅ Decide which dataset to display
  const products =
    debounced.trim().length > 0
      ? searchData?.products
      : allData?.products;

  const loading =
    debounced.trim().length > 0 ? loadingSearch : loadingAll;

  if (loading) return <ProductLoadingSkeleton />;
  if (isError) return <p className="text-red-500">Failed to load products.</p>;

  return (
    <>
      {/* ✅ Search Input */}
      <div className="relative px-10 mb-6">
        <input
          type="text"
          placeholder="Search for products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 pl-10 rounded border shadow w-full focus:outline-none focus:border-pink-500"
        />

        <span className="absolute left-12 top-1/2 -translate-y-1/2 text-gray-400">
          <AiOutlineSearch className="w-6 h-6 text-pink-600" />
        </span>
      </div>

      {/* ✅ Product Grid */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-10">
        {products?.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}

        {products?.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">
            No products found.
          </p>
        )}
      </div>
    </>
  );
};

export default ProductsList;
