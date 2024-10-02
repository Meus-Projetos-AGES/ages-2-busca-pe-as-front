import { useState } from "react";
import Input from "../../components/Input"; // Ensure this is the same Input component used in CadastroFerroVelho
import BackButton from "../../components/BackButton";
import Dropdown from "../../components/Dropdown";
import AddPieceButton from "../../components/AddPieceButton";
import Button from "../../components/Button";

const CadastroCarro = () => {
  const [pieceForms, setPieceForms] = useState([
    { nome: "", preco: "", observacao: "" },
  ]);

  const handleAddPieceClick = () => {
    setPieceForms([...pieceForms, { nome: "", preco: "", observacao: "" }]);
  };

  const handleInputChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    const newPieceForms = [...pieceForms];
    newPieceForms[index][name as keyof (typeof newPieceForms)[0]] = value;
    setPieceForms(newPieceForms);
  };

  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen bg-[#FFF4EA]">
      <div className="absolute top-6 left-6">
        <BackButton showModalOnBack={true} />
      </div>

      <div className="flex justify-center mb-6">
        <img src="/logo.svg" alt="Logo" className="w-20 h-auto" />
      </div>
      <div className="w-full max-w-4xl py-5">
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <form id="cadastro-form">
            <h2 className="text-2xl font-bold text-black mb-6">
              Adicionar Carro
            </h2>
            <div className="border-2 rounded-lg shadow-md">
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-4 ">
                  Informações do carro
                </h3>
                <div className="grid grid-cols-3 gap-x-12 gap-y-6 ">
                  <Dropdown
                    description={"Marca"}
                    options={["Honda", "Fiat", "Renaut"]}
                  />
                  <Dropdown
                    description={"Ano"}
                    options={["2019", "2020", "2021"]}
                  />
                  <Input
                    name="valor"
                    placeholder="Valor"
                    autoComplete="2.000,00"
                  />
                  <Dropdown
                    description={"Modelo"}
                    options={["Honda", "Fiat", "Renaut"]}
                  />
                  <Input
                    name="data_de_compra"
                    type="date"
                    placeholder="Data de Compra"
                    autoComplete="2024"
                  />
                </div>
              </div>
            </div>
          </form>
          <h2 className="text-2xl font-bold text-black mb-4 mt-6">
            Adicionar Peças
          </h2>
          {pieceForms.map((form, index) => (
            <form key={index} className="mt-4">
              <div className="border-2 rounded-lg shadow-md">
                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-4 ">
                    Informações da peça
                  </h3>
                  <div className="grid grid-cols-3 gap-x-12 gap-y-6 ">
                    <Input
                      name="nome"
                      type="text"
                      placeholder="Nome da peça"
                      value={form.nome}
                      onChange={(e) => handleInputChange(index, e)}
                    />
                    <Input
                      name="preco"
                      type="text"
                      placeholder="Preço"
                      value={form.preco}
                      onChange={(e) => handleInputChange(index, e)}
                    />
                    <Input
                      name="observacao"
                      type="text"
                      placeholder="Observação"
                      value={form.observacao}
                      onChange={(e) => handleInputChange(index, e)}
                    />
                  </div>
                </div>
              </div>
            </form>
          ))}

          <AddPieceButton onClick={handleAddPieceClick} />
        </div>
        <div className="flex justify-end mt-8">
          <div className="w-80">
            <Button
              isFluid={true}
              customClass="bg-amber-500 hover:bg-amber-600 text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:translate-x-1"
            >
              Cadastrar Veículo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CadastroCarro;
