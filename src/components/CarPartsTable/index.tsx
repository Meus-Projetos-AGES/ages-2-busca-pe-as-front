import React from 'react';

interface CarPart {
  id: string;
  name: string;
  status: string;
  price: string;
  date: string;
}

interface CarPartsTableProps {
  parts: CarPart[];
  carName: string;
  carYear: string;
  purchaseDate: string;
  totalRegisteredParts: number;
  totalSoldParts: number;
  cost: string;
  expectedReturn: string;
  currentReturn: string;
}

const CarPartsTable: React.FC<CarPartsTableProps> = ({
  parts,
  carName,
  carYear,
  purchaseDate,
  totalRegisteredParts,
  totalSoldParts,
  cost,
  expectedReturn,
  currentReturn,
}) => {
  return (
    <div className="bg-[#FFF4EA] p-8 rounded-lg shadow-lg max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">Carro</h2>
      <h3 className="text-4xl font-semibold text-[#2D2D2D] mb-4">
        {carName} - {carYear}
      </h3>
      <div className="flex justify-between text-gray-500 mb-4">
        <span>Peças cadastradas: <strong>{totalRegisteredParts}</strong></span>
        <span>Comprado em: <strong>{purchaseDate}</strong></span>
        <span>Peças vendidas: <strong>{totalSoldParts}</strong></span>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-500 text-sm uppercase">
              <th className="px-4 py-2 border-b-2 border-gray-200">Id da peça</th>
              <th className="px-4 py-2 border-b-2 border-gray-200">Nome da peça</th>
              <th className="px-4 py-2 border-b-2 border-gray-200">Status</th>
              <th className="px-4 py-2 border-b-2 border-gray-200">Preço</th>
              <th className="px-4 py-2 border-b-2 border-gray-200">Data</th>
            </tr>
          </thead>
          <tbody className="text-gray-700">
            {parts.map((part) => (
              <tr key={part.id} className="border-b hover:bg-gray-50">
                <td className="px-4 py-2">{part.id}</td>
                <td className="px-4 py-2">{part.name}</td>
                <td className="px-4 py-2">{part.status}</td>
                <td className="px-4 py-2">{`$ ${part.price}`}</td>
                <td className="px-4 py-2">{part.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded shadow hover:bg-orange-600">
          Editar
        </button>
        <div className="mt-6 flex justify-between items-center text-gray-700">
          <p className="text-lg">Custo: <strong>R$ {cost}</strong></p>
          <p className="text-lg">Retorno total esperado: <strong>R$ {expectedReturn}</strong></p>
          <p className="text-lg">Retorno total atual: <strong className="text-red-500">R$ {currentReturn}</strong></p>
        </div>
      </div>
    </div>
  );
};

export default CarPartsTable;
