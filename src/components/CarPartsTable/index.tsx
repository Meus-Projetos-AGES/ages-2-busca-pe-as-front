import React from 'react';
import Button from '../../components/Button';

interface CarPart {
  id: string;
  name: string;
  status: string;
  price: number;
  date: string;
}

interface CarPartsTableProps {
  parts: CarPart[];
  carName: string;
  carYear: string;
  purchaseDate: string;
  cost: number;
  expectedReturn: number;
  currentReturn: number;
}

const CarPartsTable: React.FC<CarPartsTableProps> = ({
  parts,
  carName,
  carYear,
  purchaseDate,
  cost,
  expectedReturn,
  currentReturn,
}) => {
  const totalRegisteredParts = parts.length;
  const totalSoldParts = parts.filter(
    (part) => part.status === 'sold' || part.status === 'Vendido'
  ).length;

  const formatCurrency = (value: number): string =>
    value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });

  const expectedReturnFormatted = formatCurrency(expectedReturn);
  const currentReturnFormatted = formatCurrency(currentReturn);
  const costFormatted = formatCurrency(cost);

  // Function to handle status change
  const handleStatusChange = (partId: string) => {
    // Logic to update the part's status to 'sold'
    // This would typically involve updating state or making an API call
    console.log(`Change status of part ${partId} to 'sold'`);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mx-auto w-[75rem] h-[40rem]">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Carro</h2>
        <h3 className="text-3xl font-bold text-gray-900">
          {carName} - {carYear}
        </h3>
      </div>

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

      <div className="overflow-x-auto">
        <div className="max-h-64 overflow-y-auto">
          <table className="min-w-full bg-white">
            <thead>
              <tr>
                <th className="sticky top-0 bg-gray-100 z-10 px-6 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                  Nome da peça
                </th>
                <th className="sticky top-0 bg-gray-100 z-10 px-6 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="sticky top-0 bg-gray-100 z-10 px-6 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                  Preço
                </th>
                <th className="sticky top-0 bg-gray-100 z-10 px-6 py-3 text-left text-sm font-medium text-gray-600 uppercase tracking-wider">
                  Data
                </th>
                <th className="sticky top-0 bg-gray-100 z-10 px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {parts.map((part) => (
                <tr key={part.id} className="hover:bg-gray-100">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {part.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        part.status === 'sold' || part.status === 'Vendido'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {part.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {formatCurrency(part.price)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {part.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {part.status !== 'sold' && part.status !== 'Vendido' ? (
                      <button
                        className="bg-orange-500 text-white hover:bg-orange-600 px-[0.75rem] py-[0.25rem] rounded-full"
                        onClick={() => handleStatusChange(part.id)}
                      >
                        Marcar como Vendida
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-12 flex items-start justify-between w-full">
        <Button className="bg-orange-500 text-white hover:bg-orange-600 w-44 h-10 text-base font-bold flex items-center justify-center rounded-full">
          Editar
        </Button>

        <div className="flex items-start">
          <div className="flex items-center">
            <p className="text-lg text-gray-800">
              Custo: <strong>{costFormatted}</strong>
            </p>
          </div>
          <div className="border-l border-gray-300 mx-6 self-stretch"></div>
          <div className="flex flex-col">
            <p className="text-lg text-gray-800">
              Lucro esperado: <strong>{expectedReturnFormatted}</strong>
            </p>
            <p className="text-lg text-gray-800">
              Balanço atual:{' '}
              <strong
                className={`${
                  currentReturn >= 0 ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {currentReturnFormatted}
              </strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarPartsTable;
