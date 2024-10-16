import Header from "../../components/Header";
import { CarCard } from "../../components/CarCard";
import { ContainerEstoque } from "../../components/ContainerEstoque";
import api from "../../services/api";
import { DecodedToken } from "../../dtos/decodedToken";
import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";

try {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("No token found");
  }

  const decoded = jwtDecode<DecodedToken>(token);

  console.log(decoded);

  const response = await api.get(`seller/3/cars`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  console.log(response);

  if (response.status !== 201) {
    throw new Error("Failed to submit data");
  }

  // navigate('/home');

  // Handle successful submission
} catch (error) {
  console.error("Error submitting data:", error);
  // Handle error
}

function MeuEstoque() {
  return (
    <div className="bg-orange-100">
      <Header
        leftComponent={<img src="logo.svg" alt="Logo" className="w-24 h-24" />}
        rightComponent={
          <h1 className="text-black items-center">Bom pra carro</h1>
        }
        customClass="bg-orange-100"
      />
      <ContainerEstoque>
        <CarCard
          idCar="430439"
          carName="Celta"
          costs={45000}
          currentReturn={300}
          purchaseDate="12/03/1999"
          registeredParts={30}
          expectedReturn={500}
          soldParts={30}
        />
        <CarCard
          idCar="430439"
          carName="Celta"
          costs={45000}
          currentReturn={300}
          purchaseDate="12/03/1999"
          registeredParts={30}
          expectedReturn={500}
          soldParts={30}
        />
        <CarCard
          idCar="430439"
          carName="Celta"
          costs={45000}
          currentReturn={300}
          purchaseDate="12/03/1999"
          registeredParts={30}
          expectedReturn={500}
          soldParts={30}
        />
        <CarCard
          idCar="430439"
          carName="Celta"
          costs={45000}
          currentReturn={300}
          purchaseDate="12/03/1999"
          registeredParts={30}
          expectedReturn={500}
          soldParts={30}
        />
      </ContainerEstoque>
    </div>
  );
}

export default MeuEstoque;
