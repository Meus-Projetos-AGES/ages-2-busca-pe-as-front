import { useForm } from "react-hook-form";
import Input from "../../components/Input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { DecodedToken } from "../../dtos/decodedToken";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const cepRegex = /^\d{8}$/;

const createUserFormSchema = z.object({
    cep: z.string().regex(cepRegex, { message: 'CEP deve ter 8 dígitos numéricos' }),
    endereco: z.string().min(1, { message: 'Endereço é obrigatório' }),
    numero: z.string().min(1, { message: 'Número é obrigatório' }),
    complemento: z.string().optional(),
    bairro: z.string().min(1, { message: 'Bairro é obrigatório' }),
    cidade: z.string().min(1, { message: 'Cidade é obrigatório' }),
    estado: z.string().min(1, { message: 'Estado é obrigatório' }),
});

type CreateUserFormData = z.infer<typeof createUserFormSchema>;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserFormSchema),
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      localStorage.removeItem("token");
    }
  }
    , []);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  

  const loginUser = async (data: CreateUserFormData) => {
    try {
      setIsLoading(true); // Inicia o estado de carregamento
      const response = await axios.post(`http://localhost:3000/auth/sign_in`, data);
      console.log("Login bem-sucedido:", response.data);
      localStorage.setItem("token", response.data.accessToken);
      const decoded = jwtDecode<DecodedToken>(response.data.accessToken);

      window.location.href = "/mecanico-search";
      

    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.message || "Falha no login");
      } else {
        setErrorMessage("Falha no login");
      }
    } finally {
      setIsLoading(false); // Finaliza o estado de carregamento
    }
  };

  const onSubmit = (data: CreateUserFormData) => {
    setErrorMessage(null);
    loginUser(data);
  };

  
  return (
    <div className="flex h-screen overflow-auto flex-col items-center bg-orange-500">
      <div className="flex w-[88%] h-fit shadow-lg rounded-lg bg-white flex-col justify-center items-center mt-12 mb-8 p-6">
        <ArrowBackIcon className="mb-7 relative right-[155px] " />
        <h1 className="text-[34px] font-bold mb-3">Cadastro Empresa</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm flex flex-col space-y-6">
          <div>
            <Input
              label="Estado"
              name="estado"
              register={register("estado")}
              placeholder="Digite seu estado"
              borderRadius="rounded-md"
            />
            {errors.estado && (
              <p className="text-red-500 text-xs mt-1">{errors.estado.message}</p>
            )}
          </div>
          <div>
            <Input
              label="Cidade"
              name="cidade"
              register={register("cidade")}
              placeholder="Digite sua cidade"
              borderRadius="rounded-md"
            />
            {errors.cidade && (
              <p className="text-red-500 text-xs mt-1">{errors.cidade.message}</p>
            )}
          </div>
          <div>
            <Input
              label="Bairro"
              name="bairro"
              register={register("bairro")}
              placeholder="Digite seu bairro"
              borderRadius="rounded-md"
            />
            {errors.bairro && (
              <p className="text-red-500 text-xs mt-1">{errors.bairro.message}</p>
            )}
          </div>
          <div>
            <Input
              label="Endereço"
              name="endereço"
              register={register("endereco")}
              placeholder="Digite seu endereço"
              borderRadius="rounded-md"
            />
            {errors.endereco && (
              <p className="text-red-500 text-xs mt-1">{errors.endereco.message}</p>
            )}
          </div>
          <div>
            <Input
              label="Numero"
              name="numero"
              register={register("numero")}
              placeholder="Digite seu numero"
              borderRadius="rounded-md"
            />
            {errors.numero && (
              <p className="text-red-500 text-xs mt-1">{errors.numero.message}</p>
            )}
          </div>
          <div>
            <Input
              label="Complemento"
              name="complemento"
              register={register("complemento")}
              placeholder="Digite seu complemento"
              borderRadius="rounded-md"
            />
            {errors.complemento && (
              <p className="text-red-500 text-xs mt-1">{errors.complemento.message}</p>
            )}
          </div>
          <div>
            <Input
              label="CEP"
              name="CEP"
              register={register("cep")}
              placeholder="Digite seu CEP"
              borderRadius="rounded-md"
            />
            {errors.cep && (
              <p className="text-red-500 text-xs mt-1">{errors.cep.message}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 px-4 rounded-full hover:bg-orange-600 transition mt-60 mb-2"
            disabled={isLoading}
          >
            {isLoading ? "Carregando..." : "Proximo"}
          </button>
        </form>
        {errorMessage && <p className="text-red-500 text-sm mt-4">{errorMessage}</p>}
      </div>

    </div>
  );
};

export default Login;
