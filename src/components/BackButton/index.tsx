import React from 'react';
import { useNavigate } from 'react-router-dom';

const BotaoVoltar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button
      className="flex items-center text-white bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg shadow-md transition-all duration-200 focus:outline-none transform hover:-translate-x-1"
      onClick={() => navigate(-1)}
    >
      <svg
        className="h-5 w-5 mr-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
      </svg>
      <span className="font-medium">Voltar</span>
    </button>
  );
};

export default BotaoVoltar;