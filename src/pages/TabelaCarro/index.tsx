import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CarPartsTable from '../../components/CarPartsTable';
import BackButton from '../../components/BackButton';
import api from '../../services/api';

// Importação do jwt-decode usando require
const jwt_decode = require('jwt-decode');

interface DecodedToken {
  id: string;
  // Outros campos do token, se houver
}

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

const TabelaCarro: React.FC = () => {
  const navigate = useNavigate();
  const { car_id } = useParams<{ car_id: string }>();
  const [carData, setCarData] = useState<CarPartsTableProps | null>(null);

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleFetchParts = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No token found');
      }

      // Usando jwt_decode importado via require
      const decoded: DecodedToken = jwt_decode(token);

      const response = await api.get(`seller/${decoded.id}/car/${car_id}/parts`);
      const data = response.data;

      // Converter o custo do carro para reais
      const cost = data.cost / 100;

      // Mapear as peças, convertendo os preços para reais
      const parts: CarPart[] = data.parts.map((part: any) => ({
        id: part.id.toString(),
        name: `${part.part_type.enumerator} (${data.model.brand.enumerator} ${data.model.enumerator})`,
        status: part.part_status.enumerator,
        price: part.price / 100,
        date: new Date(part.updated_at).toLocaleDateString('pt-BR'),
      }));

      // Calcular o total dos preços das peças
      const totalPartsPrice = parts.reduce(
        (acc: number, part: CarPart) => acc + part.price,
        0
      );

      // Calcular o total dos preços das peças vendidas
      const soldPartsTotal = parts.reduce(
        (acc: number, part: CarPart) =>
          part.status === 'sold' || part.status === 'Vendido'
            ? acc + part.price
            : acc,
        0
      );

      // Calcular o lucro esperado (total das peças - custo do carro)
      const expectedReturn = totalPartsPrice - cost;

      // Calcular o balanço atual (total das peças vendidas - custo do carro)
      const currentReturn = soldPartsTotal - cost;

      // Criar o objeto carData com os valores calculados
      const carData: CarPartsTableProps = {
        carName: `${data.model.brand.enumerator} ${data.model.enumerator}`,
        carYear: new Date(data.release_year).getFullYear().toString(),
        purchaseDate: new Date(data.purchase_date).toLocaleDateString('pt-BR'),
        cost: cost,
        expectedReturn: expectedReturn,
        currentReturn: currentReturn,
        parts: parts,
      };

      setCarData(carData);
    } catch (error) {
      console.error('Error fetching purchases: ', error);
    }
  };

  useEffect(() => {
    handleFetchParts();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#FFF4EA] px-4 py-6">
      <div className="self-start ml-4 mb-4">
        <BackButton onConfirmBack={handleBackClick} showModalOnBack={false} />
      </div>

      <div className="flex justify-center mb-6">
        <img src="/logo.svg" alt="Logo" className="w-16 h-auto" />
      </div>

      {carData ? (
        <CarPartsTable
          carName={carData.carName}
          carYear={carData.carYear}
          purchaseDate={carData.purchaseDate}
          cost={carData.cost}
          expectedReturn={carData.expectedReturn}
          currentReturn={carData.currentReturn}
          parts={carData.parts}
        />
      ) : (
        <p>Carregando dados...</p>
      )}
    </div>
  );
};

export default TabelaCarro;
