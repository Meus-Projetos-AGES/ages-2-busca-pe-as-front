import { ReactNode } from "react";
import "../../styles/globals.css";
import Button from "../../components/Button";

interface ContainerProps {
  children: ReactNode;
}

export const ContainerEstoque = ({ children }: ContainerProps) => {
  return (
    <div className="bg-orange-100 min-h-screen p-8">
      <div className="bg-white rounded-lg p-6 shadow-md max-w-screen-lg mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Meu Estoque</h1>
          <Button customClass="px-8 py-4 bg-accent text-lg text-white rounded-[30px] lg:w-1/3">
            Cadastrar novo carro
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {children}
        </div>
      </div>
    </div>
  );
};
