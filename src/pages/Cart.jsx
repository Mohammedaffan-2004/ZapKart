import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

 
  const convertToINR = (usd) => Math.round(usd * 83);

  
  const totalUSD = cart.reduce((sum, item) => sum + item.price, 0);
  const totalINR = convertToINR(totalUSD);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
        Your Cart
      </h1>

     
      {cart.length === 0 ? (
        <p className="text-center text-gray-500">
          Your cart is empty.
        </p>
      ) : (
        <div className="space-y-6">

      
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white shadow-md rounded p-4"
            >
              <div className="flex items-center gap-4">
             
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-20 w-20 object-contain rounded"
                />

             
                <div>
                  <h2 className="font-semibold text-lg">{item.title}</h2>
                  <p className="text-gray-600">
                    ₹{convertToINR(item.price).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

             
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded cursor-pointer"
              >
                Remove
              </button>
            </div>
          ))}

          
          <div className="text-right mt-6">
            <h3 className="text-xl font-bold">
              Total: ₹{totalINR.toLocaleString("en-IN")}
            </h3>

           
            <button
              className="mt-4 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
