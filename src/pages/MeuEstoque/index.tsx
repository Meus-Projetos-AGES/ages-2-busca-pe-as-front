import Header from "../../components/Header";
import { CarCard } from "../../components/CarCard";
import { ContainerEstoque } from "../../components/ContainerEstoque";
import api from "../../services/api";
import { DecodedToken } from "../../dtos/decodedToken";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";

function MeuEstoque() {
  
  const [stock, setStock] = useState([]);
  
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("No token found");
    }

    const decoded = jwtDecode<DecodedToken>(token);

    const getStock = async () => {
      const response = await api
        .get(`/seller/${decoded.id}/cars`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
        .then((response) => {          
          // precisa fazer um adapter aqui para ajustar como é esperado pelo componente
          console.log('response: ', response.data)
          setStock(response.data);
          return response.data;
        })
        .catch((error) => {
          console.error("Error submitting data:", error);
        });
        
    };

    getStock();
  }, []);

  return (
    <div className="bg-orange-100 min-h-screen">
      <Header
        leftComponent={<img src="logo.svg" alt="Logo" className="w-24 h-24" />}
        rightComponent={
          <h1 className="text-black items-center">Bom pra carro</h1>
        }
        customClass="bg-orange-100"
      />
      <ContainerEstoque>
        {
          stock.map((car) => {
            return (
              <CarCard
                idCar={car.id}
                carName={car.name}
                costs={car.costs}
                currentReturn={car.currentReturn}
                purchaseDate={car.purchaseDate}
                registeredParts={car.registeredParts}
                expectedReturn={car.expectedReturn}
                soldParts={car.soldParts}
              />
            );
          })
        }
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
