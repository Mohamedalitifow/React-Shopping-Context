import React from 'react'

const Footer = () => {
  const currentYear = new  Date().getFullYear();
  return (
    <div className='py-8 mt-16 border-t border-gray-300'>
      
      <div className='max-w-4xl  mx-auto text-center'>
          <p className='text-gray-600 font-normal mt-2'>
            Thanks For Visiting Our Website 
          </p>
          <p className='text-xl font-semibold mt-3 text-gray-700'>MaliTech &copy; {currentYear}</p>
      </div>
    </div>
  )
}

export default Footer