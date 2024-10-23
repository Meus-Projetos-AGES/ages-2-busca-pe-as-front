import Header from "../../components/Header";
import { CarCard } from "../../components/CarCard";
import { ContainerEstoque } from "../../components/ContainerEstoque";
import api from "../../services/api";
import { DecodedToken } from "../../dtos/decodedToken";
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
interface Car {
  id: string;
  carName: string;
  costs: number;
  purchaseDate: string;
  registeredParts: number;
  soldParts: number;
  expectedReturn: number;
  currentReturn: number;
}

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function MeuEstoque() {
  const [stock, setStock] = useState<Car[]>([]);
  const query = useQuery();

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("No token found");
    }
    
    let sellerId
    
    const queryParam = query.get("seller")
    
    if (queryParam) {
      sellerId = queryParam
    } else {
      const decoded = jwtDecode<DecodedToken>(token);
      sellerId = decoded.id
    }

    const getStock = async () => {
      try {
        const response = await api.get(`/seller/${sellerId}/cars`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const adjustedData = response.data.map((car: any) => ({
          id: car.id,
          carName: `${car.model.brand.enumerator} ${car.model.enumerator}`,
          costs: car.cost,
          currentReturn: car.currentReturn,
          purchaseDate: new Date(car.purchase_date).toLocaleDateString("pt-BR"),
          registeredParts: car.parts.length,
          expectedReturn: car.expectedReturn,
          soldParts: car.soldParts,
        }));

        setStock(adjustedData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    getStock();
  }, []);

  return (
    <div className="bg-orange-100 min-h-screen">
      <Header
        leftComponent={
          <img
            src="logo.svg"
            alt="Logo"
            className="w-24 h-24"
            onClick={() => navigate("/home")}
            style={{ cursor: "pointer" }}
          />
        }
        rightComponent={
          <h1 className="text-black items-center">Bom pra carro</h1>
        }
        customClass="bg-orange-100"
      />
      <ContainerEstoque>
        {
          stock.length === 0 && (
            <h1 className="text-2xl text-center mt-10">
              Você ainda não possui carros cadastrados
            </h1>
          )
        }
        {stock.map((car) => (
          <CarCard
            key={car.id}
            idCar={car.id}
            carName={car.carName}
            costs={car.costs}
            currentReturn={car.currentReturn}
            purchaseDate={car.purchaseDate}
            registeredParts={car.registeredParts}
            expectedReturn={car.expectedReturn}
            soldParts={car.soldParts || 0}
          />
        ))}
      </ContainerEstoque>
    </div>
  );
}

export default MeuEstoque;
