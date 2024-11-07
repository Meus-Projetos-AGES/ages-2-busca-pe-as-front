import React from "react";

interface CartItemProps {
    name: string;
    deliveryDate: string;
    quantity: number;
    price: number;
    onIncrease: () => void;
    onDecrease: () => void;
  }
  
  const CartItem: React.FC<CartItemProps> = ({ name, deliveryDate, quantity, price, onIncrease, onDecrease }) => {
    return (
      <div className="bg-white p-4 mb-4 border-b-2 border-grey">
        {/* Item Name and Delivery Info */}
        <div>
          <p className="text-gray-900 font-semibold text-base">{name}</p>
          <p className="text-sm text-gray-500">Previsto da Entrega: {deliveryDate}</p>
        </div>
  
        {/* Quantity Control and Price */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center space-x-2">
            <button
              onClick={onDecrease}
              className="border-2 border-orange-500 text-orange-500 rounded-md px-2 py-1 text-sm"
            >
              -
            </button>
            <span className="text-gray-700 font-semibold">{quantity}</span>
            <button
              onClick={onIncrease}
              className="border-2 border-orange-500 text-orange-500 rounded-md px-2 py-1 text-sm"
            >
              +
            </button>
          </div>
          <p className="text-gray-800 font-semibold">R${price.toFixed(2)}</p>
        </div>
      </div>
    );
  };

  export default CartItem;