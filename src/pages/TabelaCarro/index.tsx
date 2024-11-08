import { useNavigate, useParams } from 'react-router-dom';
import Componentetabela from '../../components/CarPartsTable';
import BackButton from '../../components/BackButton';
import { jwtDecode } from 'jwt-decode';
import { DecodedToken } from '../../dtos/decodedToken';
import api from '../../services/api';
import { useEffect, useState } from 'react';

interface Part {
  id: string;
  name: string;
  status: string;
  price: string;
  date: string;
}

interface CarData {
  carName: string;
  carYear: string;
  purchaseDate: string;
  cost: string;
  expectedReturn: string;
  currentReturn: string;
  parts: Part[];
}

const TabelaCarro = () => {
  const navigate = useNavigate();
  const { car_id } = useParams();
  const [carData, setCarData] = useState<CarData | null>(null);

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

      // Log para verificar a estrutura da resposta
      console.log(data);

      // Verificação da estrutura básica de `data`
      if (!data || !data.model || !data.parts) {
        throw new Error("Estrutura de dados inesperada na resposta da API");
      }

      // Mapeando os dados para o formato esperado
      const formattedData: CarData = {
        carName: `${data.model.brand ? data.model.brand.enumerator : "Marca Desconhecida"} ${data.model.enumerator}`,
        carYear: new Date(data.release_year).getFullYear().toString(),
        purchaseDate: new Date(data.purchase_date).toLocaleDateString("pt-BR"),
        cost: Number(data.cost).toLocaleString("pt-BR", { style: 'currency', currency: 'BRL' }),
        expectedReturn: data.expectedReturn ? Number(data.expectedReturn).toLocaleString("pt-BR", { style: 'currency', currency: 'BRL' }) : "N/A",
        currentReturn: data.currentReturn ? Number(data.currentReturn).toLocaleString("pt-BR", { style: 'currency', currency: 'BRL' }) : "N/A",
        parts: data.parts.map((part: any) => ({
          id: part.id,
          name: `${part.part_type?.enumerator ?? "Tipo Desconhecido"} (${data.model.brand ? data.model.brand.enumerator : "Marca Desconhecida"} ${data.model.enumerator})`,
          status: part.part_status?.enumerator ?? "Status Desconhecido",
          price: Number(part.price).toLocaleString("pt-BR", { style: 'currency', currency: 'BRL' }),
          date: new Date(part.created_at).toLocaleDateString("pt-BR"),
        }))
      };
      

      setCarData(formattedData);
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
        <Componentetabela {...carData} />
      ) : (
        <p>Carregando dados do carro...</p>
      )}
    </div>
  );
};

export default TabelaCarro;