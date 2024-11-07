import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

	return (
		<div className="w-full h-screen flex justify-center items-center flex-col bg-orange-100">
        <h1 className="mb-10 text-2xl sm:text-8xl">Página não encontrada</h1>
        <img className="w-3/5" src="/404.png" alt="Carro sendo guinchado" />
        <a onClick={()=>navigate(-1)} className="text-xl cursor-pointer sm:text-2xl text-orange-500">Voltar para a página anterior</a>
		</div>
	);
}

export default NotFound;
