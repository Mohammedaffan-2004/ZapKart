import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { cart } = useCart(); 
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
       
        <Link to="/" className="text-2xl font-bold text-blue-600">
          ZapKart
        </Link>

      
        <Link to="/cart" className="relative">
          <FaShoppingCart className="text-2xl text-gray-700 hover:text-blue-600 cursor-pointer" />

         
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
