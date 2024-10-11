import { useNavigate } from 'react-router-dom';
import Componentetabela from '../../components/CarPartsTable';
import BackButton from '../../components/BackButton';

const TabelaCarro = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  const parts = [
    { id: 'EL-00456', name: 'Engine Toyota 2JZ', status: 'Vendido', price: '500.00', date: '20/11/2024' },
    { id: 'EL-00455', name: 'Painel Toyota Supra', status: 'Em Estoque', price: '200.00', date: '21/10/2024' },
    { id: 'EL-00454', name: 'Farol Supra 1999', status: 'Em Estoque', price: '100.00', date: '22/09/2024' },
    { id: 'EL-00453', name: 'Capo Supra', status: 'Vendido', price: '160.00', date: '23/08/2024' },
    { id: 'EL-00452', name: 'Porta Supra 1999', status: 'Vendido', price: '130.00', date: '24/07/2024' },
  ];

  const propsTabela = {
    parts: parts,
    carName: "Toyota Supra GT",
    carYear: "1999",
    purchaseDate: "6 de Agosto de 2024",
    totalRegisteredParts: 7,
    totalSoldParts: 3,
    cost: "2.000,00",
    expectedReturn: "3.686,00",
    currentReturn: "-1.086,00",
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#FFF4EA] px-4 py-6">
      <div className="self-start ml-4 mb-4">
        <BackButton onConfirmBack={handleBackClick} showModalOnBack={false} />
      </div>

      <div className="flex justify-center mb-6">
        <img src="/logo.svg" alt="Logo" className="w-16 h-auto" />
      </div>

      <div className="w-full max-w-4xl bg-[#504F4B] rounded-lg shadow-lg p-8 border border-gray-200">
        <Componentetabela {...propsTabela} />
      </div>
    </div>
  );
};

export default TabelaCarro;
