import React from 'react';
import Button from '../../components/Button'; 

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
  cost: string;
}

const CarPartsTable: React.FC<CarPartsTableProps> = ({
  parts,
  carName,
  carYear,
  purchaseDate,
  cost,
}) => {
  const totalRegisteredParts = parts.length;
  const totalSoldParts = parts.filter((part) => part.status === 'Vendido').length;


  const parseCurrency = (value: string): number => {
    const cleanedValue = value.replace(/\./g, '').replace(',', '.');
    return parseFloat(cleanedValue);
  };

  const expectedReturnNumber = parts.reduce((total, part) => {
    const priceNumber = parseFloat(part.price);
    return total + priceNumber;
  }, 0);

  const soldPartsTotal = parts.reduce((total, part) => {
    if (part.status === 'Vendido') {
      const priceNumber = parseFloat(part.price);
      return total + priceNumber;
    }
    return total;
  }, 0);

  const costNumber = parseCurrency(cost);

  const currentReturnNumber = soldPartsTotal - costNumber;

  const formatCurrency = (value: number): string => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  };

  const expectedReturnFormatted = formatCurrency(expectedReturnNumber);
  const currentReturnFormatted = formatCurrency(currentReturnNumber);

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
                  Id da peça
                </th>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {parts.map((part) => (
                <tr key={part.id} className="hover:bg-gray-100">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {part.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {part.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        part.status === 'Vendido'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {part.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    R$ {parseFloat(part.price).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-800">
                    {part.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-12 flex items-start justify-between w-full">
        <Button
          customClass="bg-orange-500 text-white hover:bg-orange-600 w-[11rem] h-[2.5rem] text-base font-bold flex items-center justify-center rounded-[1.875rem]"
        >
          Editar
        </Button>

        <div className="flex items-start">
          <div className="flex items-center">
            <p className="text-lg text-gray-800">
              Custo: <strong>{formatCurrency(costNumber)}</strong>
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
                  currentReturnNumber >= 0 ? 'text-green-500' : 'text-red-500'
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
