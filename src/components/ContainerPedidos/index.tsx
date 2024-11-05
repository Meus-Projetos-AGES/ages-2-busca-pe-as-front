import React from "react";

interface Order {
  id: string;
  item: string;
  price: number;
  date: string;
  status: "Em estoque" | "Enviado" | "Indisponível";
}

interface ContainerPedidosProps {
  orders: Order[];
}

const ContainerPedidos: React.FC<ContainerPedidosProps> = ({ orders }) => {

  const handleActionClick = (orderId: string) => {
    console.log(`Ação executada para o pedido ${orderId}`);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md w-full max-w-6xl mx-auto mt-6 border border-gray-200">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Pedidos de compra</h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-600">Não há pedidos no momento.</p>
      ) : (
        <table className="table-fixed min-w-full bg-white rounded-lg shadow-md">
          <thead>
            <tr className="bg-gray-100">
              <th className="w-1/7 px-4 py-2 text-left font-semibold text-gray-700">ID</th>
              <th className="w-1/4 px-4 py-2 text-left font-semibold text-gray-700">Peça</th>
              <th className="w-1/7 px-4 py-2 text-left font-semibold text-gray-700">Valor</th>
              <th className="w-1/7 px-4 py-2 text-left font-semibold text-gray-700">Data</th>
              <th className="w-1/7 px-4 py-2 text-left font-semibold text-gray-700">Status</th>
              <th className="w-1/4 px-4 py-2 text-left font-semibold text-gray-700"></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-gray-200 hover:bg-gray-50 transition-colors">
                <td className="px-4 py-2 text-left text-gray-800 break-words">{order.id}</td>
                <td className="px-4 py-2 text-left text-gray-800 break-words">{order.item}</td>
                <td className="px-4 py-2 text-left text-gray-800">R$ {order.price.toFixed(2)}</td>
                <td className="px-4 py-2 text-left text-gray-800">{order.date}</td>
                <td className={`px-4 py-2 text-left ${order.status === "Enviado" ? "text-green-600" : "text-gray-800"}`}>
                  {order.status}
                </td>
                <td className="px-4 py-2 text-left">
                  <button
                    onClick={() => handleActionClick(order.id)}
                    className={`w-full px-2 py-2 rounded-full transition-clors ${order.status !== "Em estoque" ? "bg-gray-400 cursor-not-allowed" : "bg-accent text-white hover:bg-accent"}`}
                    disabled={order.status !== "Em estoque"}
                  >Confirmar venda</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ContainerPedidos;
