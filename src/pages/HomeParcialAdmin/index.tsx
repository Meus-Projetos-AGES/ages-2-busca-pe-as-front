import React, { useState } from "react";
import Input from "../../components/Input";
import Button from "../../components/Button";

interface Vendedor {
    cdv: string;
    nome: string;
}

const HomeParcialAdmin: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
        console.log(searchTerm);
    };

    // Lista de vendedores
    const vendedores: Vendedor[] = [
        { cdv: '00001', nome: "New User Premium Support" },
        { cdv: '00002', nome: "Regular User Support" }
    ];

    return (
        <div className="relative flex flex-col justify-center items-center min-h-screen bg-[#FFF4EA]">
            <div className="w-full max-w-7xl py-5 flex items-center space-x-4">
                <h2 className="text-xl font-semibold">Vendedores</h2>
                <Input
                    name="searchbar"
                    value={searchTerm}
                    onChange={handleChange}
                    placeholder="Pesquisar"
                />
                <Button className = "bg-accent text-whitegirounded-full w-80">Cadastrar Vendedor</Button>
            </div>
            
            <div className="overflow-x-auto mx-auto max-w-7xl w-full bg-white p-5 rounded-lg shadow-md">
                <table className="min-w-80 border-collapse border border-gray-300">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 p-2 text-left">CDV</th>
                            <th className="border border-gray-300 p-2 text-left">Nome</th>
                        </tr>
                    </thead>
                    <tbody>
                    {vendedores
                        .filter(vendedor => 
                            vendedor.nome.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            vendedor.cdv.includes(searchTerm)
                        )
                        .map((vendedor) => (
                            <tr key={vendedor.cdv}>
                                <td className="border border-gray-300 p-2">{vendedor.cdv}</td>
                                <td className="border border-gray-300 p-2">{vendedor.nome}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default HomeParcialAdmin;