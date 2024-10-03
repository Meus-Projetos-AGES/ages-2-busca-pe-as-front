import React, { useState } from "react";
import Input from "../../components/Input";
import Dropdown from "../../components/Dropdown";
import Button from "../../components/Button";
import Header from "../../components/Header";
import { useNavigate } from "react-router-dom";

interface Vendedor {
    cdv: string;
    nome: string;
}


const HomeParcialAdmin: React.FC = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    function onClick(){
        navigate("/cadastro-ferrovelho")
    }    

    // Lista de vendedores (apenas um mock do que vai ser puxado do back)
    const vendedores: Vendedor[] = [
        { cdv: '00001', nome: "New User Premium Support" },
        { cdv: '00002', nome: "Regular User Support" },
        {cdv: '00003', nome: "Junkyard"}
    ];

    const leftComponent = <h2 className="text-xl font-semibold ml-4">Vendedores</h2>;
    const centerComponent = (
        <div className = "w-full">
            <Input
                name="searchbar"
                value={searchTerm}
                onChange={handleChange}
                placeholder="Pesquisar"
                icon="searchIcon.svg"
            />
        </div>
    );

    const opcoes: string[] = [
        "Meu perfil", "Sair"
    ]
           
    // Dropdown suspeito
    const rightComponent = (
    <div>
        <Dropdown
            description="Super Admin"
            options = {opcoes}
            customClass="bg-transparent w-40"
            enableSearch = {false}
        ></Dropdown>
    </div>
    );

    
    return (
        <div className="relative flex flex-col justify-center items-center min-h-screen bg-orange-100">
                <Header 
                leftComponent = {leftComponent}
                centerComponent = {centerComponent}
                rightComponent = {rightComponent}
                customClass="w-full mx-auto space-between space-x-20 p-6 place-items-center bg-transparent"
                />
            <div className="overflow-x-auto mx-auto max-w-screen-lg w-full bg-white p-5 rounded-lg shadow-md">
                <table className="min-w-80 border-collapse border border-gray-300 w-full">
                    <thead>
                        <tr>
                            <th className="border border-gray-300 p-2 text-left">CDV</th>
                            <th className="border border-gray-300 p-2 text-left">
                                <div className="flex justify-between items-center">
                                    Nome 
                                    <Button className="bg-accent text-white rounded-full w-60 h-10" onClick = {onClick}>Cadastrar Vendedor</Button>
                                </div>
                            </th>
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