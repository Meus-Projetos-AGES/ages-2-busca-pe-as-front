import React from 'react';

interface PedidoInteiroProps {
    numeroPedido: string;
    previsaoEntrega: string;
    status: string;
    valorTotal: number;
}

const PedidoInteiro: React.FC<PedidoInteiroProps> = ({ numeroPedido, previsaoEntrega, status, valorTotal }) => {
    return (
        <div className="flex justify-between items-start p-4 border border-gray-300 rounded-lg mb-4 bg-white">
            <div className="flex flex-col">
                <h3 className="text-lg font-semibold text-gray-800">Pedido #{numeroPedido}</h3>
                <p className="text-sm text-gray-600">Previsão de Entrega: {previsaoEntrega}</p>
                <p className={`text-sm font-medium ${statusClass(status)}`}>Status: {status}</p>
            </div>
            <div className="flex flex-col items-end">
                <p className="text-sm text-gray-500">Valor Total</p>
                <h3 className="text-lg font-semibold text-gray-800">R$ {valorTotal.toFixed(2)}</h3>
            </div>
        </div>
    );
};

// Função auxiliar para definir a cor do status
const statusClass = (status: string) => {
    switch (status) {
        case 'Aguardando confirmação':
            return 'text-yellow-500';
        case 'Enviado':
            return 'text-blue-500';
        case 'Entregue':
            return 'text-green-500';
        default:
            return 'text-gray-500';
    }
};

export default PedidoInteiro;
