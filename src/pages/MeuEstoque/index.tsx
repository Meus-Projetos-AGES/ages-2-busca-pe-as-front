import React from "react";
import Header from "../../components/Header";
import { CarCard } from "../../components/CarCard";
import { ContainerEstoque } from "../../components/ContainerEstoque";
import logo from "../../../public/logo.svg";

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
