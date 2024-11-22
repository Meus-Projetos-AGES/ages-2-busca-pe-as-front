import { useNavigate, useParams } from 'react-router-dom';
import Componentetabela from '../../components/CarPartsTable';
import BackButton from '../../components/BackButton';
import { jwtDecode } from 'jwt-decode';
import { DecodedToken } from '../../dtos/decodedToken';
import api from '../../services/api';
import { useEffect, useState } from 'react';

interface CarPart {
  id: string;
  name: string;
  status: string;
  price: string;
  date: string;
}

interface CarPartsTableProps {
  carName: string;
  carYear: string;
  purchaseDate: string;
  cost: string;
  expectedReturn: string;
  currentReturn: string;
  parts: CarPart[];
}

const TabelaCarro = () => {
  const navigate = useNavigate();
  const { car_id } = useParams();
  const [carData, setCarData] = useState<CarPartsTableProps | null>(null);

  const handleBackClick = () => {
    navigate(-1);
  };

  const handleFetchParts = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        throw new Error("No token found");
      }
      const decoded = jwtDecode<DecodedToken>(token);
      const response = await api.get(`seller/${decoded.id}/car/${car_id}/parts`);
      const data = response.data;

      const carData: CarPartsTableProps = {
        carName: `${data.model.brand.enumerator} ${data.model.enumerator}`,
        carYear: new Date(data.release_year).getFullYear().toString(),
        purchaseDate: new Date(data.purchase_date).toLocaleDateString("pt-BR"),
        cost: (data.cost / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
        expectedReturn: ('0'),
        currentReturn: (data.parts.reduce((acc: number, part: { price: number; part_status: { enumerator: string } }) => 
          part.part_status.enumerator === 'sold' ? acc + part.price : acc, 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
        parts: data.parts.map((part: any) => ({
          id: part.id.toString(),
          name: `${part.part_type.enumerator} (${data.model.brand.enumerator} ${data.model.enumerator})`,
          status: part.part_status.enumerator,
          price: (part.price ),
          date: new Date(part.updated_at).toLocaleDateString("pt-BR"),
        })),
      };

      console.log((data.parts.reduce((acc: number, part: { price: number; part_status: { enumerator: string } }) => 
        part.part_status.enumerator === 'sold' ? acc + part.price : acc, 0) / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));
      

      setCarData(carData);
    } catch (error) {
      console.error("Error fetching purchases: ", error);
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
        <Componentetabela
          carName={carData.carName}
          carYear={carData.carYear}
          purchaseDate={carData.purchaseDate}
          cost={carData.cost}
          expectedReturn={'0'}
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
