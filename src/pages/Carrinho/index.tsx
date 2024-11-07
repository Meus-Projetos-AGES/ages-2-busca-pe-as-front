import React, { useState } from 'react';
import CardDetalhePagamento from '../../components/CardDetalhePagamento';
import Button from '../../components/Button';
import CartItem from '../../components/ItemCarrinho';

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  deliveryDate: string;
}

const Carrinho: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: 1, name: 'Porta D. E. (Ford Fiesta 2011)', price: 540.00, quantity: 2, deliveryDate: '22/01/2025' },
    { id: 2, name: 'Porta D. E. (Ford Fiesta 2011)', price: 540.00, quantity: 2, deliveryDate: '22/01/2025' },
    { id: 3, name: 'Porta D. E. (Ford Fiesta 2011)', price: 540.00, quantity: 2, deliveryDate: '22/01/2025' },
    { id: 4, name: 'Porta D. E. (Ford Fiesta 2011)', price: 540.00, quantity: 2, deliveryDate: '22/01/2025' },
    { id: 5, name: 'Porta D. E. (Ford Fiesta 2011)', price: 540.00, quantity: 2, deliveryDate: '22/01/2025' },
  ]);

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryFee = 15.65;

  const handleIncrement = (id: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrement = (id: number) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id && item.quantity > 0 ? { ...item, quantity: item.quantity - 1 } : item
      )
    );
  };

  return (
    <div className="flex flex-col items-center h-full bg-orange-500">
      <div className="w-full max-w-md flex-grow flex flex-col items-center p-4 overflow-hidden h-full">
        <div className="mb-6 mt-4">
          <img
            src="/logoprojeto.png"
            alt="Logo"
            className="rounded-full w-24 h-24"
          />
        </div>
        <h2 className="text-2xl font-normal text-center text-white mb-6">
          Itens no Carrinho ({totalItems})
        </h2>
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 flex flex-col flex-grow overflow-y-auto">

          {/* Cart Items */}
          
            {cartItems.map(item => (
              <CartItem
                name={item.name}
                deliveryDate={item.deliveryDate}
                quantity={item.quantity}
                price={item.price}
                onIncrease={() => handleIncrement(item.id)}
                onDecrease={() => handleDecrement(item.id)}
              />
            ))}
          

          {/* Payment Details */}
          <div className="p-4 flex justify-center">
            <CardDetalhePagamento
              total={'R$' + totalPrice.toFixed(2)}
              desconto='R$0'
              taxaEntrega={'R$' + deliveryFee.toFixed(2)}
              valorTotal={'R$' + (totalPrice + deliveryFee).toFixed(2)}
              numItens={totalItems}
            />
          </div>

          {/* Place Order Button */}

          <Button className="bg-orange-400 text-white font-bold py-4 rounded-full w-full">
            Realizar pedido
          </Button>

        </div>
      </div>
    </div>

  );
};

export default Carrinho;