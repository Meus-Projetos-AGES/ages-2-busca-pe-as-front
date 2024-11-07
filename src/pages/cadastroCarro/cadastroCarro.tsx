/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import Input from "../../components/Input";
import BackButton from "../../components/BackButton";
import Dropdown from "../../components/Dropdown";
import AddPieceButton from "../../components/AddPieceButton";
import Button from "../../components/Button";
import CloseIcon from "@mui/icons-material/Close";
import { z } from "zod";
import api from "../../services/api";
import { DecodedToken } from "../../dtos/decodedToken";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import Stepper from "../../components/Stepper";
import StepperComponent from "../../components/Stepper";

const carSchema = z.object({
  marca: z.number().min(1, { message: "Marca é obrigatória" }),
  ano: z.string().min(1, { message: "Ano é obrigatório" }),
  valor: z.string().min(1, { message: "Valor é obrigatório" }),
  modelo: z.number().min(1, { message: "Modelo é obrigatório" }),
  data_de_compra: z
    .string()
    .min(1, { message: "Data de compra é obrigatória" }),
});

const pieceSchema = z.object({
  nome: z.number().min(1, { message: "Nome da peça é obrigatório" }),
  preco: z.string().min(1, { message: "Preço da peça é obrigatório" }),
  observacao: z.string().optional(),
});

interface partDto {
  nome: string;
  preco: string;
  id: string;
  observacao?: string;
}

interface optionDto {
  label: string;
  value: string;
}

const CadastroCarro = () => {
  const [carData, setCarData] = useState({
    marca: "",
    ano: "",
    valor: "",
    modelo: "",
    data_de_compra: "",
  });
  const [carBrandSelected, setCarBrandSelected] = useState("");
  const [carBrand, setCarBrand] = useState<optionDto[] | []>([]);
  const [carPart, setCarPart] = useState<optionDto[] | []>([]);
  const [carModel, setCarModel] = useState<optionDto[] | []>([]);
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 70 }, (_, i) => ({
    value: (currentYear - i).toString(),
    label: (currentYear - i).toString(),
  }));
  
  
  useEffect(() => {
    const fetchBrands = async () => {
      const data = await api.get(`/brand`).then((response) => response.data).catch((error) => console.error('Error fetching brands: ', error))
      
      if (!data) {
        return;
      }

      const brandAdated = data.map(
        (item: { enumerator: string; id: string }) => {
          return {
            label: item.enumerator,
            value: item.id,
          };
        }
      );

      setCarBrand(brandAdated);
    };

    const fetchParts = async () => {
      const data = await api
        .get(`/part`)
        .then((response) => response.data)
        .catch((error) => console.error("Error fetching parts: ", error));

      if (!data) {
        return;
      }

      const partAdated = data.map(
        (item: { enumerator: string; id: string }) => {
          return {
            label: item.enumerator,
            value: item.id,
          };
        }
      );

      setCarPart(partAdated);
    };

    fetchBrands();
    fetchParts();
  }, []);

  useEffect(() => {
    const fetchModel = async () => {
      const data = await api
        .get(`/brand/${carBrandSelected}/model`)
        .then((response) => response.data)
        .catch((error) => console.error("Error fetching models: ", error));

      if (!data) {
        return;
      }

      const modelAdated = data.map(
        (item: { enumerator: string; id: string }) => {
          return {
            label: item.enumerator,
            value: item.id,
          };
        }
      );

      setCarModel(modelAdated);
    };
    if (carBrandSelected) {
      fetchModel();
    }
  }, [carBrandSelected]);

  const [pieceForms, setPieceForms] = useState<partDto[]>([
    { nome: "", preco: "", observacao: "", id: "" },
  ]);

  const navigate = useNavigate();

  const [carErrors, setCarErrors] = useState<any>({});
  const [pieceErrors, setPieceErrors] = useState<any[]>([]);

  const handleAddPieceClick = () => {
    setPieceForms([
      ...pieceForms,
      { nome: "", preco: "", observacao: "", id: "" },
    ]);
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

    const formattedData = {
      model: {
        model_id: Number(carData.modelo),
      },
      release_year: carData.ano,
      cost: parseFloat(carData.valor),
      purchase_date: carData.data_de_compra,
      parts: pieceForms.map((piece) => ({
        part_type_id: Number(piece.nome),
        description: piece.observacao,
        price: parseFloat(piece.preco),
      })),
    };

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("No token found");
      }

      const decoded = jwtDecode<DecodedToken>(token);

      const response = await api.post(
        `/seller/${decoded.id}/cars`,
        formattedData
      );

      if (response.status !== 201) {
        throw new Error("Failed to submit data");
      }

      navigate("/home", {
        state: { createdCar: true }
      });

      // Handle successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
      // Handle error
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

      <StepperComponent step={1} />
      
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
                      placeholder={"Marca"}
                      options={carBrand}
                      name="marca"
                      value={carBrandSelected}
                      onOptionSelect={(option: optionDto) =>{
                        setCarBrandSelected(option.value);
                        handleCarInputChange({
                          target: { name: "marca", value: option.value },
                        } as unknown as React.ChangeEvent<HTMLInputElement>)
                      }
                      }
                    />
                    {carErrors.marca && (
                      <p className="text-red-500 mt-1">{carErrors.marca}</p>
                    )}
                  </div>
                  <div>
                    <Dropdown
                      placeholder={"Ano"}
                      options={years}
                      name="ano"
                      value={carData.ano}
                      onOptionSelect={(option: optionDto) =>
                        handleCarInputChange({
                          target: { name: "ano", value: option.value },
                        } as unknown as React.ChangeEvent<HTMLInputElement>)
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
                      type="number"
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
                      placeholder={"Modelo"}
                      options={carModel}
                      name="modelo"
                      value={carData.modelo}
                      onOptionSelect={(option: optionDto) =>
                        handleCarInputChange({
                          target: {
                            name: "modelo",
                            value: option.value,
                          },
                        } as unknown as React.ChangeEvent<HTMLInputElement>)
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
                        placeholder={"Nome da peça"}
                        options={carPart}
                        name="nome"
                        value={form.nome}
                        onOptionSelect={(option: optionDto) =>
                          handleInputChange(index, {
                            target: { name: "nome", value: option.value },
                          } as unknown as React.ChangeEvent<HTMLInputElement>)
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
                        type="number"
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
