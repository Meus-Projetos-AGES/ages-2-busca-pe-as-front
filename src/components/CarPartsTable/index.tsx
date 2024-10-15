import React from 'react';
import Button from '../../components/Button'; // Ajuste o caminho conforme necessário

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
    <div className="bg-white p-4 rounded-lg shadow-md mx-auto w-[72.625rem] h-[44.125rem]">
      {/* Seção do Cabeçalho */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Carro</h2>
        <h3 className="text-3xl font-bold text-gray-900">
          {carName} - {carYear}
        </h3>
      </div>

      {/* Seção Resumo */}
      <div className="flex flex-wrap justify-between bg-gray-50 p-4 rounded-lg mb-6">
        <div className="flex flex-col items-center mb-4 md:mb-0">
          <span className="text-sm text-gray-600">Peças cadastradas</span>
          <span className="text-xl font-semibold text-gray-800 mt-1">
            {totalRegisteredParts}
          </span>
        </div>
        <div className="flex flex-col items-center mb-4 md:mb-0">
          <span className="text-sm text-gray-600">Comprado em</span>
          <span className="text-xl font-semibold text-gray-800 mt-1">
            {purchaseDate}
          </span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-sm text-gray-600">Peças vendidas</span>
          <span className="text-xl font-semibold text-gray-800 mt-1">
            {totalSoldParts}
          </span>
        </div>
      </div>
      {/* Seção da Tabela */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded-lg">
          <thead>
            <tr>
              <th className="px-6 py-3 border-b border-gray-200 bg-gray-100 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Id da peça
              </th>
              <th className="px-6 py-3 border-b border-gray-200 bg-gray-100 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Nome da peça
              </th>
              <th className="px-6 py-3 border-b border-gray-200 bg-gray-100 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 border-b border-gray-200 bg-gray-100 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Preço
              </th>
              <th className="px-6 py-3 border-b border-gray-200 bg-gray-100 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                Data
              </th>
            </tr>
          </thead>
          <tbody>
            {parts.map((part) => (
              <tr
                key={part.id}
                className="odd:bg-white even:bg-gray-200 hover:bg-gray-300"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {part.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {part.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${part.status === 'Vendido'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                      }`}
                  >
                    {part.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  R$ {part.price}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                  {part.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Seção do Rodapé */}
      <div className="mt-12 flex items-start justify-between w-full">
        {/* Botão Editar com bordas arredondadas de 30px */}
        <Button
          customClass="bg-orange-500 text-white hover:bg-orange-600 w-[10.5rem] h-[2rem] text-base font-bold flex items-center justify-center rounded-[1.875rem]"
        >
          Editar
        </Button>

        {/* Custos e Retornos */}
        <div className="flex items-start">
          {/* Custos */}
          <div className="flex items-center">
            <p className="text-lg text-gray-800">
              Custo: <strong>R$ {cost}</strong>
            </p>
          </div>

          {/* Separador Vertical */}
          <div className="border-l border-gray-300 mx-6 self-stretch"></div>

          {/* Retornos */}
          <div className="flex flex-col">
            <p className="text-lg text-gray-800">
              Retorno total esperado: <strong>R$ {expectedReturn}</strong>
            </p>
            <p className="text-lg text-gray-800">
              Retorno total atual:{' '}
              <strong
                className={`${parseFloat(
                  currentReturn.replace('.', '').replace(',', '.')
                ) >= 0
                    ? 'text-green-500'
                    : 'text-red-500'
                  }`}
              >
                R$ {currentReturn}
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarPartsTable;
