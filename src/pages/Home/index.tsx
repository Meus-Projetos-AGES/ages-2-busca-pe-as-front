import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import BackButton from '../../components/BackButton';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    console.log('quit_homescreen');
    navigate('/'); // <== voltar 
  };

  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen bg-[#FFF4EA]">
      
      {/*botao de voltar*/}
      <div className="absolute top-6 left-6">
        <BackButton
          showModalOnBack={true}
          onConfirmBack={handleLogout}
        />
      </div>

      {/* logo */}
      <div className="flex justify-center mb-6">
        <img src="/logo.svg" alt="Logo" className="w-24 h-auto" />
      </div>

      {/* container */}
      <div className="w-full max-w-4xl bg-white p-14 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">Bem-vindo ao Buscapeças!</h2>
        <p className="text-gray-600 text-center text-sm mb-8">Por favor, selecione uma das opções abaixo</p>
        <div className="flex flex-row gap-14 justify-center items-center">
          <Button 
            customClass="w-56 h-56 bg-[#FF8E29] text-white hover:bg-amber-600 hover:text-[#FFF] rounded-lg text-xl font-semibold transition duration-300 flex items-center justify-center relative"
            onClick={() => navigate('/')}
          >
            <img 
              src="/carro-branco.png" 
              alt="icone carro" 
              className="absolute left-4 top-4 w-12 h-12 transition duration-300 opacity-100 group-hover:opacity-0" 
            />
            <span className="z-10">Cadastrar carro</span>
          </Button>
          
          <Button 
            customClass="w-56 h-56 bg-[#FF8E29] text-white hover:bg-amber-600 hover:text-[#FFF] rounded-lg text-xl font-semibold transition duration-300 flex items-center justify-center relative"
            onClick={() => navigate('/')}
          >
            <img 
              src="/estoque-branco.png" 
              alt="icone estoque" 
              className="absolute left-4 top-4 w-12 h-12 transition duration-300 opacity-100 group-hover:opacity-0" 
            />
            <span className="z-10">Ver estoque</span>
          </Button>
          
          <Button 
            customClass="w-56 h-56 bg-[#FF8E29] text-white hover:bg-amber-600 hover:text-[#FFF] rounded-lg text-xl font-semibold transition duration-300 flex items-center justify-center relative"
            onClick={() => navigate('/')}
          >
            <img 
              src="/rendimentos-branco.png" 
              alt="icone rendimentos" 
              className="absolute left-4 top-4 w-12 h-12 transition duration-300 opacity-100 group-hover:opacity-0" 
            />
            <span className="z-10">Rendimentos</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Home;
