import { useForm } from "react-hook-form";
import Input from "../../components/Input";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useBuyerRegisterStore } from "../../stores/useBuyerRegisterStore.ts";
import { useState } from "react";
import axios from "axios";

const createUserCredentialsSchema = z.object({
    emailPessoal: z
        .string()
        .nonempty("O email é obrigatório")
        .email("Formato de email inválido")
        .toLowerCase(),
    cpf: z.string().length(11, "CPF deve ter 11 dígitos numéricos"),
    usuario: z.string().min(4, "O usuário precisa de pelo menos 4 caracteres"),
    senha: z.string().min(4, "A senha precisa de pelo menos 4 caracteres"),
    confirmarSenha: z.string().min(4, "A confirmação de senha precisa de pelo menos 4 caracteres"),
}).refine((data) => data.senha === data.confirmarSenha, {
    path: ['confirmarSenha'],
    message: 'As senhas não coincidem',
});

type UserCredentialsFormData = z.infer<typeof createUserCredentialsSchema>;

const BuyerRegisterStep3 = () => {
    const {
        cadastroComprador,
        setCadastroComprador,
    } = useBuyerRegisterStore();

    // Mapeia os dados para corresponder ao tipo UserCredentialsFormData
    const initialFormData: UserCredentialsFormData = {
        emailPessoal: cadastroComprador.email || '',
        cpf: cadastroComprador.document_number || '',
        usuario: cadastroComprador.user?.username || '',
        senha: '',
        confirmarSenha: '',
    };

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<UserCredentialsFormData>({
        resolver: zodResolver(createUserCredentialsSchema),
        defaultValues: initialFormData,
    });

    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const onSubmit = async (data: UserCredentialsFormData) => {
        setErrorMessage(null);
        setCadastroComprador({
            email: data.emailPessoal,
            document_number: data.cpf,
            user: {
                username: data.usuario,
                password: data.senha,
            },
        });
        setIsLoading(true);

        try {
            // Ajuste a URL do endpoint conforme necessário
            const response = await axios.post('/api/buyers/register', { ...cadastroComprador, ...data });

            if (response.data?.accessToken) {
                localStorage.setItem("token", response.data.accessToken);
            }

            alert("Cadastro concluído com sucesso!");
            setCadastroComprador({}); // Limpa os dados da store após o sucesso
        } catch (error) {
            if (axios.isAxiosError(error)) {
                setErrorMessage(error.response?.data?.message || "Falha no envio do cadastro");
            } else {
                setErrorMessage("Falha no envio do cadastro");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm flex flex-col space-y-6">
            <div>
                <Input
                    type="email"
                    label="Email"
                    name="emailPessoal"
                    register={register("emailPessoal")}
                    placeholder="Digite seu email"
                    borderRadius="rounded-md"
                />
                {errors.emailPessoal && (
                    <p className="text-red-500 text-xs mt-1">{errors.emailPessoal.message}</p>
                )}
            </div>
            <div>
                <Input
                    label="CPF"
                    name="cpf"
                    register={register("cpf")}
                    placeholder="Digite o CPF"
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
                    register={register("usuario")}
                    placeholder="Digite seu usuário"
                    borderRadius="rounded-md"
                />
                {errors.usuario && (
                    <p className="text-red-500 text-xs mt-1">{errors.usuario.message}</p>
                )}
            </div>
            <div>
                <Input
                    type="password"
                    label="Senha"
                    name="senha"
                    register={register("senha")}
                    placeholder="Digite sua senha"
                    borderRadius="rounded-md"
                />
                {errors.senha && (
                    <p className="text-red-500 text-xs mt-1">{errors.senha.message}</p>
                )}
            </div>
            <div>
                <Input
                    type="password"
                    label="Confirmar Senha"
                    name="confirmarSenha"
                    register={register("confirmarSenha")}
                    placeholder="Confirme sua senha"
                    borderRadius="rounded-md"
                />
                {errors.confirmarSenha && (
                    <p className="text-red-500 text-xs mt-1">{errors.confirmarSenha.message}</p>
                )}
            </div>
            <button
                type="submit"
                className="w-full bg-orange-500 text-white py-2 px-4 rounded-full hover:bg-orange-600 transition mt-60 mb-2"
                disabled={isLoading}
            >
                {isLoading ? "Carregando..." : "Finalizar Cadastro"}
            </button>
            {errorMessage && <p className="text-red-500 text-sm mt-4">{errorMessage}</p>}
        </form>
    );
};

export default BuyerRegisterStep3;
