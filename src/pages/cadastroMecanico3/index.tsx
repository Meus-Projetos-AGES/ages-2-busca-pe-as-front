import { useForm } from "react-hook-form";
import Input from "../../components/Input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { useEffect, useState } from "react";
import Button from '../../components/Button';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useLocation, useNavigate } from "react-router-dom";

const cpfRegex = /^\d{11}$/;

const createUserFormSchema = z
  .object({
  emailPessoal: z
    .string()
    .nonempty("O email é obrigatório")
    .email("Formato de email inválido")
    .toLowerCase(),
  cpf: z.string().regex(cpfRegex, { message: 'CPF deve ter 11 dígitos numéricos' }),
  usuario: z.string().min(4, "O usuário precisa de 5 caracteres"),
  password: z.string().min(4, "A senha precisa de 4 caracteres"),
  passwordMatch: z.string().min(4, "A senha precisa de 4 caracteres"),

})
.refine((data) => data.password === data.passwordMatch, {
  path: ['confirmarSenha'],
  message: 'As senhas não coincidem',
});


type CreateUserFormData = z.infer<typeof createUserFormSchema>;

const MecanicoCadastro3 = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { formData } = location.state || {};

  useEffect(() => {
     const match = formData.telefone.match(/\((\d{2})\)/);
     formData.codigoArea = match[1];
     formData.numeroTelefone  = formData.telefone.replace(/^\(\d{2}\)/, '').trim();
     formData.codigoPais = "+55"
    if (formData) {
      // Faz o log das informações recebidas
      console.log("Dados recebidos na segunda etapa:", formData);
    }
  }, [formData]);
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
  

  const registerUser = async (data: any) => {
    try {

      setIsLoading(true);
      const response = await axios.post(`http://localhost:3000/buyer`, data);
      console.log('response: ', response)
      alert('Usuário cadastrado com sucesso!');

      // Navega para a próxima página com os dados combinados
      navigate("/mecanico-cadastro3");
      

    } catch (error) {
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.message || "Falha no register");
      } else {
        setErrorMessage("Falha no cadastro");
      }
    } finally {
      setIsLoading(false); // Finaliza o estado de carregamento
    }
  };

  const onSubmit = async (data: CreateUserFormData) => {
    
    console.log("oi");
    const formattedData = {
      user: {
        username: data.usuario, // Nome do representante do usuário
        email: data.emailPessoal,
        password: data.password,
        document_number: data.cpf, // CPF do representante
        role: {
          enumerator: 'buyer', // Assume-se 'buyer' conforme o schema fornecido
        },
      },
      company_name: formData.nomeEmpresa,
      trading_name: formData.nomeEmpresa,
      document_number: formData.cnpj,
      email: formData.email,
      phone_country_code: formData.telefone.codigoPais,
      phone_area_code: formData.telefone.codigoArea,
      phone_number: formData.telefone.numeroTelefone,
      street: formData.endereco.rua,
      neighborhood: formData.endereco.bairro,
      number: formData.endereco.numero,
      city: formData.endereco.cidade,
      state: formData.endereco.estado,
      complement: formData.endereco.complemento,
      postal_code: formData.endereco.cep,
    };

    setErrorMessage(null);
    registerUser(formattedData);

  };
  
  const handleConfirmBack = () => {
    navigate('/mecanico-cadastro2'); 
  };

  
  return (
    <div className="flex h-screen flex-col items-center bg-orange-500">
      <div className="flex w-[88%] h-fit shadow-lg rounded-lg overflow-hidden bg-white flex-col justify-center items-center mt-12 p-6">
        <ArrowBackIcon onClick={handleConfirmBack} className="mb-7 relative right-[155px] " />
        <h1 className="text-[34px] font-bold mb-3">Cadastro Pessoal</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm flex flex-col space-y-6">
          <div>
            <Input
              type="email"
              label="Email"
              name="email"
              register={register("emailPessoal")}
              placeholder="Digite seu email"
              borderRadius="rounded-md"
              icon="logoemail.svg"
            />
            {errors.emailPessoal && (
              <p className="text-red-500 text-xs mt-1">{errors.emailPessoal.message}</p>
            )}
          </div>
          <div>
          <Input
                    label="CPF"
                    name="cpf"
                    placeholder="Digite o CPF"
                    register={register('cpf')}
                    autoComplete="off"
                    borderRadius="rounded-md"
                  />

            {errors.cpf && (
              <p className="text-red-500 text-xs mt-1">{errors.cpf.message}</p>
            )}
          </div>

          <div>
          <Input
                    label="Usuário"
                    name="usuario"
                    placeholder="Digite seu usuário"
                    register={register('usuario')}
                    autoComplete="tel"
                    borderRadius="rounded-md"
                  />

            {errors.usuario && (
              <p className="text-red-500 text-xs mt-1">{errors.usuario.message}</p>
            )}
          </div>
          <div>
            <Input
              type="password"
              name="password"
              label="Senha"
              register={register("password")}
              placeholder="Digite sua senha"
              borderRadius="rounded-md"
            />

            {errors.password && (
              <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>
            )}
          </div>
          <div>
            <Input
              type="password"
              name="password2"
              label="Comfirme sua senha"
              register={register("passwordMatch")}
              placeholder="Comfirme sua senha"
              borderRadius="rounded-md"
            />

            {errors.passwordMatch && (
              <p className="text-red-500 text-xs mt-1">{errors.passwordMatch.message}</p>
            )}
          </div>

          <Button
            isFluid={true}
            onClick={handleSubmit(onSubmit)}
            className="w-full bg-orange-500 text-white py-2 px-4 rounded-full hover:bg-orange-600 transition mt-60 mb-2"
            disabled={isLoading}
          >
            {isLoading ? "Carregando..." : "Registrar"}
          </Button>
        </form>
        {errorMessage && <p className="text-red-500 text-sm mt-4">{errorMessage}</p>}
      </div>

    </div>
  );
};

export default MecanicoCadastro3;
