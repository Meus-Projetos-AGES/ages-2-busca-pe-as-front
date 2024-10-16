import { Link } from "react-router-dom";

function NotFound() {

	return (
		<div className="w-full h-screen flex justify-center items-center flex-col bg-orange-100">
        <h1 className="mb-10 text-8xl">Página não encontrada</h1>
        <img className="w-3/5" src="/404.png" alt="Carro sendo guinchado" />
        <Link to="/home" className="text-2xl text-orange-500">Voltar para a página inicial</Link>     
		</div>
	);
}

export default NotFound;
