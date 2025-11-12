import React from 'react'

const ProductDetailsSkeleton = () => {
  return (
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      
      {/* Image Gallery Skeleton */}
      <div className="flex flex-col gap-4">
        <div className="bg-gray-200 h-8 w-3/4 rounded-md animate-pulse mb-2"></div>
        {/* Main Image */}
        <div className="bg-gray-200 h-[400px] w-full rounded-xl animate-pulse"></div>

        {/* Thumbnail Skeletons */}
        <div className="flex gap-3">
          {[...Array(4)].map((_, idx) => (
            <div
              key={idx}
              className="bg-gray-300 h-20 w-20 rounded-md animate-pulse"
            ></div>
          ))}
        </div>
      </div>

      {/* Product Info Skeleton */}
      <div className="flex flex-col gap-6 mt-10">
        {/* Title and Price */}
        <div>
          
          {/* <div className="bg-gray-100 h-6 w-1/4 rounded-md animate-pulse"></div> */}
        </div>

        {/* Description */}
        <div className="bg-gray-100 h-24 rounded-md animate-pulse"></div>

     

        {/* Quantity Selector */}
        <div className="flex gap-4 justify-between">
          <div className="bg-gray-200 h-10 w-24 rounded-md animate-pulse"></div>
          <div className="bg-gray-300 h-10 w-32 rounded-md animate-pulse"></div>
        </div>


   {/* Rating */}
        <div className="bg-gray-200 h-6 w-32 rounded-md animate-pulse"></div>


        {/* Add to Cart Button */}
        <div>
          <div className="bg-gray-200 h-12 w-40 rounded-md animate-pulse"></div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailsSkeleton