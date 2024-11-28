//eslint-disable @typescript-eslint/no-explicit-any
import { useEffect, useState } from "react";
import CarForm from "../../components/CarForm";
import PieceForm from "../../components/PieceForm";
import AddPieceButton from "../../components/AddPieceButton";
import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import BackButton from "../../components/BackButton";
import api from "../../services/api";
import { DecodedToken } from "../../dtos/decodedToken";
import { jwtDecode } from "jwt-decode";
import Toast from "../../components/Toast";
import { ClosedCaptionDisabledSharp } from "@mui/icons-material";

interface optionDto {
  value: string;
  label: string;
}

const pieceSchema = z.object({
  nome: z
    .number()
    .refine(value => value !== 0, { message: "Nome da peça é obrigatório" }),
  preco: z.string().min(1, { message: "Preço da peça é obrigatório" }),
  observacao: z.string().optional(),
});

const carSchema = z.object({
  marca: z
    .number()
    .refine(value => value !== 0, { message: "Marca é obrigatória" }),
  ano: z.string().min(1, { message: "Ano é obrigatório" }),
  valor: z.string().min(1, { message: "Valor é obrigatório" }),
  modelo: z
    .number()
    .refine(value => value !== 0, { message: "Modelo é obrigatório" }),
  data_de_compra: z
    .string()
    .min(1, { message: "Data de compra é obrigatória" }),
});

type CarData = z.infer<typeof carSchema>;

interface PieceData {
  nome: number;
  preco: string;
  id: string;
  observacao?: string;
}

interface EditarCarroProps {
    marca: number;
    ano: string;
    valor: string;
    modelo: number;
    data_de_compra: string;
    car_id: number;
    parts?: PieceData[];
    }

const EditarCarro = ({
  marca,
  ano,
  valor,
  modelo,
  data_de_compra,
  car_id
}: EditarCarroProps
) => {

  //mock parts
  const parts = [
    //editar primeira peça, adicionar outras duas
    { nome: 1, preco: "100.00", id: "1", observacao: "Peça A" },
    { nome: 2, preco: "200.00", id: "2", observacao: "Peça B" },
    { nome: 3, preco: "300.00", id: "", observacao: "Peça C" },

  ];

  const [carData, setCarData] = useState<CarData>({ marca: marca, ano: ano, valor: valor, modelo: modelo, data_de_compra: data_de_compra });
  const [pieceForms, setPieceForms] = useState<PieceData[]>(parts);
  const [carErrors, setCarErrors] = useState<any>({});
  const [pieceErrors, setPieceErrors] = useState<any[]>([]);
  const [failedDelete, setFailedDelete] = useState(false);
  const [toastKey, setToastKey] = useState(0);

  const navigate = useNavigate();

  const handleCarInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCarData({
      ...carData,
      [name]: value,
    });
  };

  const [carBrandSelected, setCarBrandSelected] = useState(marca);
  const [carBrand, setCarBrand] = useState<optionDto[] | []>([]);
  const [carPart, setCarPart] = useState<optionDto[] | []>([]);
  const [carModel, setCarModel] = useState<optionDto[] | []>([]);
  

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
      //console.log("fetching models");
      fetchModel();
    }
  }, [carBrandSelected]);

  const handleAddPieceClick = () => {
    setPieceForms([...pieceForms, { nome: 0, preco: "", id: "", observacao: "" }]);
    setPieceErrors([...pieceErrors, {}]);
  };

  const handlePieceInputChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    const newPieceForms = [...pieceForms];
    newPieceForms[index][name as keyof PieceData] = value;
    setPieceForms(newPieceForms);
  };

  const handleDeletePiece = async (index: number) => {
    if (pieceForms.length <= 1) return;
    const pieceToDelete = pieceForms[index];
  
    if (pieceToDelete.id) {
      try {
        const response = await api.put(`/part/${pieceToDelete.id}/delete`);
        if (response.status >= 200 && response.status < 300) {
          console.log(`Piece with ID ${pieceToDelete.id} deleted successfully.`);
        } else {
          throw new Error(`Failed to delete part: ${response.statusText}`);
        }
      } catch (error) {
        
        console.error(`Error deleting part with ID ${pieceToDelete.id}:`, error);
        setFailedDelete(true);
        setToastKey (toastKey + 1);
        return; 
      }
    }
    const newPieces = [...pieceForms];
    newPieces.splice(index, 1);
    setPieceForms(newPieces);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    console.log(carData);

    const carValidation = carSchema.safeParse(carData);
    if (!carValidation.success) {
      setCarErrors(carValidation.error.flatten().fieldErrors);
      
      const readableErrors = Object.fromEntries(Object.entries(carValidation.error.flatten().fieldErrors).map(([key, value]) => [key, value.join(', ')]));
      console.log(readableErrors)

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

    const formattedCar = {
      model: {
        model_id: Number(carData.modelo),
      },
      release_year: carData.ano,
      cost: parseFloat(carData.valor),
      purchase_date: carData.data_de_compra,
    };

    const existingParts = pieceForms.filter(piece => piece.id);
    const newParts = pieceForms.filter(piece => !piece.id);

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("No token found");
      }

      const decoded = jwtDecode<DecodedToken>(token);
      //console.log(decoded.id);

      const carResponse = await api.put(
        `/seller/${decoded.id}/cars/${car_id}`,
        formattedCar
      );

      if (carResponse.status < 200 || carResponse.status >= 300) {
        throw new Error(`Failed to submit car data: ${carResponse.statusText}`);
      }

      // Update existing parts
      for (const part of existingParts) {
        const partData = {
          part_status_id: 1,
          part_type_id: Number(part.nome),
          description: part.observacao,
          price: parseFloat(part.preco),
        };
        const id = parseInt(part.id);

        const partResponse = await api.put(
          `/part/${id}`,
          partData
        );

        if (partResponse.status < 200 || partResponse.status >= 300) {
          console.log("Error updating old parts");
          throw new Error(`Failed to update part data: ${partResponse.statusText}`);
        }
      }

      // Add new parts
      for (const part of newParts) {
        const partData = {
          car_id: car_id,
          part_type_id: Number(part.nome),
          description: part.observacao,
          price: parseFloat(part.preco),
        };

        const partResponse = await api.post(
          `/part`,
          partData
        );

        if (partResponse.status < 200 || partResponse.status >= 300) {
          console.log("Error adding new parts");
          throw new Error(`Failed to add part data: ${partResponse.statusText}`);
        }
      }

      navigate("/home");

      // Handle successful submission
    } catch (error) {
      console.error("Error submitting data:", error);
      // Handle error
    }
  };

  return (
    
    <div className="relative flex flex-col justify-center items-center min-h-screen bg-[#FFF4EA]">
      <Toast key = {toastKey} message="Esta peça não pode ser deletada porque é parte de uma compra" isOpen={failedDelete} isSuccess ={false}/>
      <div className="absolute top-6 left-6">
        <BackButton showModalOnBack={true} />
      </div> 
      <div className="flex justify-center mb-6">
        <img src="/logo.svg" alt="Logo" className="w-20 h-auto" />
      </div>
      <div className="w-full max-w-7xl py-5">
        <div className="bg-white p-8 rounded-lg shadow-lg max-h-[75vh] overflow-y-scroll">
          <div className="w-full max-w-7xl py-5">
            <form onSubmit={handleSubmit}>
            <h2 className="text-2xl font-bold text-black mb-6">
              Editar Carro
            </h2>
              <CarForm
                carData={carData}
                carErrors={carErrors}
                carBrand={carBrand}
                carModel={carModel}
                onCarInputChange={handleCarInputChange}
                onBrandSelect={(option: optionDto) => setCarBrandSelected(option.value)}
              />
              <h2 className="text-2xl font-bold text-black mb-4 mt-6">
              Editar Peças
              </h2>
              {pieceForms.map((pieceForm, index) => (
                <PieceForm
                  key={index}
                  index={index}
                  form={pieceForm}
                  errors={pieceErrors[index]}
                  carPart={carPart}
                  handleInputChange={handlePieceInputChange}
                  handleDelete={handleDeletePiece}
                />
              ))}
              
              
            </form>
            <AddPieceButton onClick={handleAddPieceClick} />
          </div>
          
        </div>
        <div className="flex justify-end mt-8">
                <div className="w-80">
                  <Button
                    isFluid={true}
                    customClass="bg-amber-500 hover:bg-amber-600 text-white transition-all duration-300 shadow-md hover:shadow-lg transform hover:translate-x-1"
                    onClick={handleSubmit}
                  >
                    Editar Veículo
                  </Button>
                </div>
              </div>
      </div>
    </div>
  );
};

export default EditarCarro;