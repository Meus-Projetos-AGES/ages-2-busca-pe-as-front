import { useForm } from "react-hook-form";
import Input from "../../components/Input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import { DecodedToken } from "../../dtos/decodedToken";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const cnpjRegex = /^\d{14}$/;
const telefoneRegex = /^\d{10,11}$/;

const createUserFormSchema = z.object({
  email: z
    .string()
    .nonempty("O email é obrigatório")
    .email("Formato de email inválido")
    .toLowerCase(),
    cnpj: z.string().regex(cnpjRegex, { message: 'CNPJ deve ter 14 dígitos numéricos' }),
    telefone: z.string().regex(telefoneRegex, { message: 'Telefone inválido' }),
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
    <div className="flex h-screen flex-col items-center bg-orange-500">
      <div className="flex w-[88%] h-fit shadow-lg rounded-lg overflow-hidden bg-white flex-col justify-center items-center mt-12 p-6">
        <ArrowBackIcon className="mb-7 relative right-[155px] " />
        <h1 className="text-[34px] font-bold mb-3">Cadastro Empresa</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm flex flex-col space-y-6">
          <div>
            <Input
              type="email"
              label="Email"
              name="email"
              register={register("email")}
              placeholder="Digite seu email"
              borderRadius="rounded-md"
              icon="logoemail.svg"
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
            )}
          </div>
          <div>
          <Input
                    label="CNPJ"
                    name="cnpj"
                    placeholder="Digite o CNPJ"
                    register={register('cnpj')}
                    autoComplete="off"
                    borderRadius="rounded-md"
                  />

            {errors.cnpj && (
              <p className="text-red-500 text-xs mt-1">{errors.cnpj.message}</p>
            )}
          </div>

          <div>
          <Input
                    label="Telefone"
                    name="telefone"
                    type="tel"
                    placeholder="Digite o telefone"
                    register={register('telefone')}
                    autoComplete="tel"
                    borderRadius="rounded-md"
                  />

            {errors.telefone && (
              <p className="text-red-500 text-xs mt-1">{errors.telefone.message}</p>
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
