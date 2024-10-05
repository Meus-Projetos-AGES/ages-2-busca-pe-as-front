import { useForm } from "react-hook-form";
import Input from "../../components/Input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

const createUserFormSchema = z.object({
  email: z
      .string()
      .nonempty("O email é obrigatório")
      .email("Formato de email inválido")
      .toLowerCase(),
  password: z.string().min(4, "A senha precisa de 4 caracteres"),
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
    if(token) {
      localStorage.removeItem("token");
    }
  }
  , []);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState(false);

  const loginUser = async (data: CreateUserFormData) => {
    try {
      setIsLoading(true); // Inicia o estado de carregamento
      const response = await axios.post(`http://localhost:3000/auth/sign_in`, data);
      console.log("Login bem-sucedido:", response.data);
      localStorage.setItem("token", response.data.accessToken);
      const decoded = jwtDecode(response.data.accessToken);
  
      if(decoded?.role === "admin") {
        window.location.href = "/cadastro-ferrovelho";
      } else {
        window.location.href = "/home";
      }
      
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

  const togglePasswordVisibility = () => {
    setShowPassword((prevState) => !prevState); // Alterna entre mostrar e esconder senha
  };

  return (
      <div className="flex h-screen flex-col items-center bg-orange-500">
        <div className="mb-12 mt-10">
              <img src="/logoprojeto.png" alt="Logo" className="rounded-full size-24 overflow-visible" />
        </div>
        <div className="flex w-[80%] h-[65%] shadow-lg rounded-lg overflow-hidden">
          <div className="bg-white flex flex-col justify-center items-center p-10">
            {/*Primeira metade da tela*/}
            <h1 className="text-3xl font-bold mb-3">Entrar</h1>
            <div className="mb-14 flex gap-1">
            <h1 className="text-xs font-boldtext-neutral-500">Não tem uma conta? </h1>
            <a href="" className="text-xs text-blue-400 font-boldtext-neutral-500"> Cadastre-se</a>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm flex flex-col space-y-6">
              <div>
                {/* Campo Email */}
                <Input
                    type="email"
                    label="Email"
                    name="email"
                    register={register("email")}
                    placeholder="Digite seu email"
                />
                {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                )}
              </div>
              <div>
                <Input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    label="Senha"
                    register={register("password")}
                    placeholder="Digite sua senha"
                    icon="/olhoSenha.svg"
                />
                
                {errors.password && (
                    <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
                )}
              </div>
            
              <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-2 px-4 rounded-full hover:bg-orange-600 transition mt-60 mb-2"
                  disabled={isLoading}
              >
                {isLoading ? "Carregando..." : "Log in"}
              </button>
            </form>
            {/* Exibir erro de login */}
            {errorMessage && <p className="text-red-500 text-sm mt-4">{errorMessage}</p>}
          </div>

        </div>
        
      </div>
  );
};

export default Login;
