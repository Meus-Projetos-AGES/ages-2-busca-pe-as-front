// src/components/BackButton.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Modal from '../Modal/index'; // Certifique-se de importar corretamente o componente Modal

interface BackButtonProps {
  showModalOnBack?: boolean;
  onConfirmBack?: () => void;
}

const BackButton: React.FC<BackButtonProps> = ({ showModalOnBack = false, onConfirmBack }) => {
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleBackClick = () => {
    if (showModalOnBack) {
      setShowModal(true);
    } else {
      navigate(-1); // Navega para a página anterior sem modal
    }
  };

  const handleConfirmBack = () => {
    setShowModal(false);
    if (onConfirmBack) {
      onConfirmBack(); // Executa a função personalizada passada como prop
    } else {
      navigate(-1); // Ação padrão se nenhuma função personalizada for fornecida
    }
  };

  const handleCancelBack = () => {
    setShowModal(false); // Fecha o modal sem navegar
  };

  return (
    <>
      <button
        className="flex items-center text-primary hover:text-accent transition-colors duration-300 focus:outline-none"
        onClick={handleBackClick}
      >
        <ArrowBackIcon className="mr-2" fontSize="large" />
        <span className="font-medium text-lg">Voltar</span>
      </button>

      {showModalOnBack && (
        <Modal
          isOpen={showModal}
          title="Confirmação"
          content="Você tem certeza que deseja voltar? Todas as informações não salvas serão perdidas."
          onCancel={handleCancelBack}
          onConfirm={handleConfirmBack}
        />
      )}
    </>
  );
};

export default BackButton;
