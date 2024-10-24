import React, { useState } from 'react';
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";


interface PartType {
  id: number;
  description: string;
  price: number;
  car: {
    model: {
      enumerator: string;
    };
    release_year: string;
  };
  part_type: {
    enumerator: string;
  };
}

interface PurchasePartType {
  part: PartType;
}

interface PurchaseCardProps {
  index: number;
  description: string;
  purchase_parts: PurchasePartType[];
  created_at: string;
}

const PurchaseCard: React.FC<PurchaseCardProps> = ({
  index,
  description,
  purchase_parts,
  created_at,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const totalPrice = purchase_parts.reduce((sum, pp) => sum + pp.part.price, 0);
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className={`w-full border rounded-lg p-4 shadow-sm ${index !== 0 ? 'mt-4' : ''}`}>
      <div 
        className="cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex justify-between mb-2">
          <h3 className="font-semibold">{description}</h3>
          <span className="font-semibold text-gray-600">
            R$ {totalPrice.toLocaleString('pt-BR')}
          </span>
        </div>
        <div className="flex justify-between text-sm text-gray-500">
          <span>Data da compra</span>
          <span className="font-semibold">{formatDate(created_at)}</span>
        </div>
        <div className="flex justify-center mt-4">
          {isExpanded ? (
            <KeyboardArrowUp className="text-gray-500" />
          ) : (
            <KeyboardArrowDown className="text-gray-500" />
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-4 border-t pt-4">
          {purchase_parts.map((pp, partIndex) => (
            <div 
              key={pp.part.id}
              className={`p-3 rounded-lg ${partIndex !== 0 ? 'border-t pt-4' : ''}`}
            >
              <div className="flex justify-between mb-2">
                <span className="font-semibold">{pp.part.description}</span>
                <span className="font-semibold text-gray-600">
                  R$ {pp.part.price.toLocaleString('pt-BR')}
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Tipo de peça</span>
                <span>Modelo do carro</span>
              </div>
              <div className="flex justify-between text-sm mt-1">
                <span className="font-semibold">{pp.part.part_type.enumerator}</span>
                <span className="font-semibold">{pp.part.car.model.enumerator}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PurchaseCard;