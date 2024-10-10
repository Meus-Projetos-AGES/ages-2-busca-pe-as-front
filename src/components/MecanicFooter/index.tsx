import React from 'react';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import HistoryIcon from '@mui/icons-material/History';

// Define the props for each icon
interface IconButtonProps {
  icon: React.ElementType; // Expect a Material-UI icon component
  label: string;
  route: string; // Add a route prop
}

const IconButton: React.FC<IconButtonProps> = ({ icon: Icon, label, route }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(route);
  };

  return (
    <div className="flex flex-col items-center justify-center p-2" onClick={handleClick}>
      <Icon className="text-orange-500 text-3xl" />
      <span className="mt-1 text-orange-500 text-xs font-semibold flex justify-center items-center">
        {label}
      </span>
    </div>
  );
};

const IconMenu: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-around bg-white border-t-2 border-orange-400 py-2 shadow-lg">
      {/* Icon components */}
      <IconButton 
        icon={SearchIcon} 
        label="Buscar peças" 
        route="/search" // Add the route
      />
      <IconButton 
        icon={ShoppingCartIcon} 
        label="Carrinho de Compras" 
        route="/cart" // Add the route
      />
      <IconButton 
        icon={HistoryIcon} 
        label="Histórico de Compras" 
        route="/history" // Add the route
      />
    </div>
  );
};

export default IconMenu;