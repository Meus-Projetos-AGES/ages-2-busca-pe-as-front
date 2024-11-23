import React from "react";
import { Seller } from "../../utils/types/entities";

interface ContainerFerroVelhoProps {
    seller: Seller;
    isLoading: boolean;
}

const ContainerFerroVelho: React.FC<ContainerFerroVelhoProps> = ({ seller }) => {
    console.log(seller);
    return (
        <div className="bg-white p-4 rounded-lg shadow-md w-full max-w-6xl mt-6 border mx-auto border-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Informações do Vendedor</h2>
            <div className="text-center text-gray-600">
                <p>ID do Usuário:</p>
                <p className="font-bold">{seller.user_id}</p>
                <p>Código do Vendedor:</p>
                <p className="font-bold">{seller.seller_code}</p>
                <p>Nome da Empresa:</p>
                <p className="font-bold">{seller.company_name}</p>
                <p>Nome Comercial:</p>
                <p className="font-bold">{seller.trading_name}</p>
                <p>CNPJ:</p>
                <p className="font-bold">{seller.document_number}</p>
                <p>Telefone:</p>
                <p className="font-bold">
                    {seller.phone_country_code} {seller.phone_area_code} {seller.phone_number}
                </p>
                <p>Email:</p>
                <p className="font-bold">{seller.email}</p>
            </div>
        </div>
    );
};

export default ContainerFerroVelho;
