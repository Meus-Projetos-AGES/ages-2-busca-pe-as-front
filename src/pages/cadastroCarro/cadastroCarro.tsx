/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import Input from "../../components/Input";
import BackButton from "../../components/BackButton";
import Dropdown from "../../components/Dropdown";
import AddPieceButton from "../../components/AddPieceButton";
import Button from "../../components/Button";
import axios from "axios";
import CloseIcon from "@mui/icons-material/Close";
import { z } from "zod";

const carSchema = z.object({
  marca: z.string().min(1, { message: "Marca é obrigatória" }),
  ano: z.string().min(1, { message: "Ano é obrigatório" }),
  valor: z.string().min(1, { message: "Valor é obrigatório" }),
  modelo: z.string().min(1, { message: "Modelo é obrigatório" }),
  data_de_compra: z
    .string()
    .min(1, { message: "Data de compra é obrigatória" }),
});

const pieceSchema = z.object({
  nome: z.string().min(1, { message: "Nome da peça é obrigatório" }),
  preco: z.string().min(1, { message: "Preço da peça é obrigatório" }),
  observacao: z.string().optional(),
});

interface partDto {
  nome: string;
  preco: string;
  observacao?: string;
}

const CadastroCarro = () => {
  const [carData, setCarData] = useState({
    marca: "",
    ano: "",
    valor: "",
    modelo: "",
    data_de_compra: "",
  });

  const [pieceForms, setPieceForms] = useState<partDto[]>([
    { nome: "", preco: "", observacao: "" },
  ]);

  const [carErrors, setCarErrors] = useState<any>({});
  const [pieceErrors, setPieceErrors] = useState<any[]>([]);

  const handleAddPieceClick = () => {
    setPieceForms([...pieceForms, { nome: "", preco: "", observacao: "" }]);
    setPieceErrors([...pieceErrors, {}]);
  };

  const handleInputChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    const newPieceForms = [...pieceForms];
    newPieceForms[index][name as keyof partDto] = value;
    setPieceForms(newPieceForms);
  };

  const handleCarInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCarData({
      ...carData,
      [name]: value,
    });
  };

  const onDelete = (idx: number) => {
    if (pieceForms.length <= 1) return;
    const newPieces = [...pieceForms];
    newPieces.splice(idx, 1);
    const newErrors = [...pieceErrors];
    newErrors.splice(idx, 1);
    setPieceForms(newPieces);
    setPieceErrors(newErrors);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const carValidation = carSchema.safeParse(carData);
    if (!carValidation.success) {
      setCarErrors(carValidation.error.flatten().fieldErrors);
      return;
    } else {
      setCarErrors({});
    }

    const newPieceErrors = [...pieceErrors];
    let hasPieceError = false;
    pieceForms.forEach((piece, index) => {
      const pieceValidation = pieceSchema.safeParse(piece);
      if (!pieceValidation.success) {
        hasPieceError = true;
        newPieceErrors[index] = pieceValidation.error.flatten().fieldErrors;
      } else {
        newPieceErrors[index] = {};
      }
    });

    if (hasPieceError) {
      setPieceErrors(newPieceErrors);
      return;
    } else {
      setPieceErrors([]);
    }

    try {
      const response = await axios.post("/api/cadastroCarro", {
        carData,
        pieceForms,
      });
      console.log("Car data submitted successfully:", response.data);
    } catch (error) {
      console.error("Error submitting car data:", error);
    }
  };

  return (
    <div className="relative flex flex-col justify-center items-center min-h-screen bg-[#FFF4EA]">
      <div className="absolute top-6 left-6">
        <BackButton showModalOnBack={true} />
      </div>

      <div className="flex justify-center mb-6">
        <img src="/logo.svg" alt="Logo" className="w-20 h-auto" />
      </div>
      <div className="w-full max-w-7xl py-5">
        <div className="bg-white p-8 rounded-lg shadow-lg max-h-[75vh] overflow-y-scroll">
          <form id="cadastro-form" onSubmit={handleSubmit}>
            <h2 className="text-2xl font-bold text-black mb-6">
              Adicionar Carro
            </h2>
            <div className="border-[1px] rounded-lg shadow-sm">
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-4 ">
                  Informações do carro
                </h3>
                <div className="grid grid-cols-3 gap-x-12 gap-y-6 ">
                  <div>
                    <Dropdown
                      description={"Marca"}
                      options={["Honda", "Fiat", "Renaut"]}
                      name="marca"
                      value={carData.marca}
                      onOptionSelect={(value: string) =>
                        handleCarInputChange({
                          target: { name: "marca", value },
                        } as React.ChangeEvent<HTMLInputElement>)
                      }
                    />
                    {carErrors.marca && (
                      <p className="text-red-500 mt-1">{carErrors.marca}</p>
                    )}
                  </div>
                  <div>
                    <Dropdown
                      description={"Ano"}
                      options={["2019", "2020", "2021"]}
                      name="ano"
                      value={carData.ano}
                      onOptionSelect={(value: string) =>
                        handleCarInputChange({
                          target: { name: "ano", value },
                        } as React.ChangeEvent<HTMLInputElement>)
                      }
                    />
                    {carErrors.ano && (
                      <p className="text-red-500 mt-1">{carErrors.ano}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      name="valor"
                      placeholder="Valor"
                      value={carData.valor}
                      onChange={handleCarInputChange}
                      autoComplete="2.000,00"
                    />
                    {carErrors.valor && (
                      <p className="text-red-500 mt-1">{carErrors.valor}</p>
                    )}
                  </div>

                  <div>
                    <Dropdown
                      description={"Modelo"}
                      options={["Honda", "Fiat", "Renaut"]}
                      name="modelo"
                      value={carData.modelo}
                      onOptionSelect={(value: string) =>
                        handleCarInputChange({
                          target: { name: "modelo", value },
                        } as React.ChangeEvent<HTMLInputElement>)
                      }
                    />
                    {carErrors.modelo && (
                      <p className="text-red-500 mt-1">{carErrors.modelo}</p>
                    )}
                  </div>
                  <div>
                    <Input
                      name="data_de_compra"
                      type="date"
                      placeholder="Data de Compra"
                      value={carData.data_de_compra}
                      onChange={handleCarInputChange}
                      autoComplete="2024"
                    />
                    {carErrors.data_de_compra && (
                      <p className="text-red-500 mt-1">
                        {carErrors.data_de_compra}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </form>
          <h2 className="text-2xl font-bold text-black mb-4 mt-6">
            Adicionar Peças
          </h2>
          {pieceForms.map((form, index) => (
            <form key={index} className="mt-4">
              <div className="border-[1px] rounded-lg shadow-sm relative">
                <CloseIcon
                  onClick={() => {
                    onDelete(index);
                  }}
                  className="absolute top-2 right-2 cursor-pointer hover:text-red-600"
                />

                <div className="p-4">
                  <h3 className="text-lg font-semibold mb-4 ">
                    Informações da peça
                  </h3>
                  <div className="grid grid-cols-3 gap-x-12 gap-y-6 ">
                    <div>
                      <Dropdown
                        description={"Nome da peça"}
                        options={["Porta", "Janela", "Renaut"]}
                        name="nome"
                        value={form.nome}
                        onOptionSelect={(value: string) =>
                          handleInputChange(index, {
                            target: { name: "nome", value },
                          } as React.ChangeEvent<HTMLInputElement>)
                        }
                      />
                      {pieceErrors[index]?.nome && (
                        <p className="text-red-500 mt-1">
                          {pieceErrors[index].nome}
                        </p>
                      )}
                    </div>
                    <div>
                      <Input
                        name="preco"
                        type="text"
                        placeholder="Preço"
                        value={form.preco}
                        onChange={(e) => handleInputChange(index, e)}
                      />
                      {pieceErrors[index]?.preco && (
                        <p className="text-red-500 mt-1">
                          {pieceErrors[index].preco}
                        </p>
                      )}
                    </div>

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
              onClick={handleSubmit}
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
