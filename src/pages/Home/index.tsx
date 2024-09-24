import Input from '../../components/Input';
import ButtonHome from '../../components/ButtonHome';

function Home() {

	return (
		<div>
			<header className="w-full flex justify-center items-center text-8xl">
        <h1>Home</h1>
      </header>
        <div>
         <Input label="Pesquisar" placeholder="Digite o nome do carro" />
         <ButtonHome
  icon="/key.svg"
  onClick={() => console.log("Botão clicado")}
>
  Clique Aqui
</ButtonHome>
        </div>
		</div>
	);
}

export default Home;
