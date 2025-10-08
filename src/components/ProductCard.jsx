export default function ProductCard({ product, addToCart }) {
  // Convert USD to INR (approximate)
  const convertToINR = (usd) => {
    const conversionRate = 83;
    return Math.round(usd * conversionRate);
  };

  return (
    <div className="bg-white shadow-sm hover:shadow-lg transition-shadow duration-300 rounded-lg p-4 flex flex-col">
      
    
      <img
        src={product.thumbnail}
        alt={product.title}
        className="h-48 object-contain mb-4 rounded"
      />
 <h2 className="font-semibold text-lg mb-2 line-clamp-2">
        {product.title}
      </h2>

     
      <p className="text-gray-700 font-medium mb-4">
        ₹{convertToINR(product.price).toLocaleString("en-IN")}
      </p>

      
      <button
        onClick={() => addToCart(product)}
        className="mt-auto bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded cursor-pointer"
      >
        Add to Cart
      </button>
    </div>
  );
}
