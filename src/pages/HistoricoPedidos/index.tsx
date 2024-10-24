import React from 'react';
import Pedidos from '../../components/CardPedido';

const HistoricoPedidos: React.FC = () => {
    // Dados inseridos manualmente
    const pedidos = [
        {
            numeroPedido: '0001',
            previsaoEntrega: '22/01/2025',
            status: 'Aguardando confirmação',
            valorTotal: 1500.00,
        },
        {
            numeroPedido: '0002',
            previsaoEntrega: '28/01/2025',
            status: 'Enviado',
            valorTotal: 2300.50,
        },
        {
            numeroPedido: '0003',
            previsaoEntrega: '01/02/2025',
            status: 'Entregue',
            valorTotal: 3200.00,
        },
    ];

    return (
        <div className="p-4 bg-gray-100 min-h-screen">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Testando Pedidos Inteiros</h1>
            <div className="grid grid-cols-1 gap-4">
                {pedidos.map((pedido, index) => (
                    <Pedidos
                        key={index}
                        numeroPedido={pedido.numeroPedido}
                        previsaoEntrega={pedido.previsaoEntrega}
                        status={pedido.status}
                        valorTotal={pedido.valorTotal}
                    />
                ))}
            </div>
        </div>
    );
};

export default HistoricoPedidos;
