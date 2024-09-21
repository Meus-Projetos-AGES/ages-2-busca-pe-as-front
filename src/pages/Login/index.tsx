import { useForm } from "react-hook-form";
import Input from "../../components/Input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "react-query";
import { useState } from "react";

const createUserFormSchema = z.object({
  email: z
      .string()
      .nonempty("O email é obrigatório")
      .email("Formato de email inválido")
      .toLowerCase(),
  password: z.string().min(2, "A senha precisa de 2 caracteres"),
});

type CreateUserFormData = z.infer<typeof createUserFormSchema>;

const loginUser = async (data: CreateUserFormData) => {
    const response = await fetch(`http://localhost:3000/auth/sign_in`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorResponse = await response.json();
      const errorMessage = errorResponse.translation || "Erro ao fazer login";
      throw new Error(errorMessage);
    }

    return response.json();
  };


const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserFormSchema),
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);


  const mutation = useMutation(loginUser, {
    onSuccess: (data) => {
      console.log("Login bem-sucedido:", data);
      localStorage.setItem("token", data.accessToken);
      window.location.href = "/cadastro-ferrovelho";
    },
    onError: (error: any) => {
      setErrorMessage(error.message || "Falha no login");
    },
  });

  const onSubmit = (data: CreateUserFormData) => {
    setErrorMessage(null);
    mutation.mutate(data);
  };

  return (
      <div className="flex h-screen justify-center items-center bg-amber-50">
        <div className="flex w-[80%] h-[80%] shadow-lg rounded-lg overflow-hidden">
          <div className="w-1/2 bg-white flex flex-col justify-start items-center p-10">
            {/*Primeira metade da tela*/}
            <h1 className="text-3xl font-bold mb-16 mt-20">Login</h1>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-sm flex flex-col space-y-6"
            >
              <div>
                {/* Campo Email */}
                <Input
                    type="email"
                    label="Email"
                    name="email"
                    register={register("email")}
                    placeholder="Digite seu email"
                    icon="/logoemail.svg"
                />
                {errors.email && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.email.message}
                    </p>
                )}
              </div>
              <div>
                <Input
                    type="password"
                    name="password"
                    label="Senha"
                    register={register("password")}
                    placeholder="Digite sua senha"
                    icon="/logosenha.svg"
                />
                {errors.password && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.password.message}
                    </p>
                )}
              </div>
              <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-2 px-4 rounded-full hover:bg-orange-600 transition mt-60 mb-2"
                  disabled={mutation.isLoading}
              >
                {mutation.isLoading ? "Carregando..." : "Log in"}
              </button>
            </form>
            {/* Exibir erro de login */}
            {errorMessage && (
                <p className="text-red-500 text-sm mt-4">{errorMessage}</p>
            )}
          </div>

          <div className="w-1/2 bg-orange-500 flex flex-col justify-center items-center">
            {/*Segunda metade da tela*/}
            <div className="p-10 rounded-lg mb-6" style={{ marginTop: "100px" }}>
              <img src="/logoprojeto.png" alt="Logo" />
            </div>
            <div className="mb-80 mt-4">
              <h2 className="text-2xl font-bold text-center text-white">
                Bem-vindo <br /> de volta!
              </h2>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Login;
