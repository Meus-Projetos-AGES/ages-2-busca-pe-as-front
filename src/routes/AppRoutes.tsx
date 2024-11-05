import { Routes, Route } from "react-router-dom";

import Layout from "../layouts/Layout";
import LayoutMecanico from "../layouts/LayoutMecanico";

import ProtectedRoute from "./ProtectedRoute";

import HomeFerroVelho from "../pages/HomeFerroVelho";
import Login from "../pages/Login";
import LoginMecanico from "../pages/LoginMecanico";
import NotFound from "../pages/NotFound";
import CadastroFerrosVelhos from "../pages/cadastroFerroVelho/cadastroFerroVelhos";
import CadastroRepresentante from "../pages/cadastroRepresentante/cadastroRepresentante";
import MeuEstoque from "../pages/MeuEstoque";
import HomeParcialAdmin from "../pages/HomeParcialAdmin";
import CadastroCarro from "../pages/cadastroCarro/cadastroCarro";
import VehiclePartSearch from "../pages/VehiclePartSearch";
import BuyerPurchases from "../pages/BuyerPurchases";
import Reports from "../pages/Reports";
import Carrinho from "../pages/Carrinho";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/mecanico" element={<LoginMecanico />} />
        <Route path="/" element={<Login />} />

        <Route element={<LayoutMecanico />}>
          <Route
            path="/mecanico/busca"
            element={
              <ProtectedRoute allowedRoles={["buyer", "admin"]}>
                <VehiclePartSearch />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route element={<LayoutMecanico />}>
          <Route
            path="/mecanico/historico"
            element={
              <ProtectedRoute allowedRoles={["buyer", "admin"]}>
                <BuyerPurchases />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route element={<LayoutMecanico />}>
          <Route
            path="/mecanico/carrinho"
            element={
              <ProtectedRoute allowedRoles={["buyer", "admin"]}>
                <Carrinho />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route
          path="/home"
          element={
            <ProtectedRoute allowedRoles={["seller", "admin"]}>
              <HomeFerroVelho />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cadastro-carro"
          element={
            <ProtectedRoute allowedRoles={["seller", "admin"]}>
              <CadastroCarro />
            </ProtectedRoute>
          }
        />

        <Route
          path="/estoque"
          element={
            <ProtectedRoute allowedRoles={["seller", "admin"]}>
              <MeuEstoque />
            </ProtectedRoute>
          }
        />

        <Route
          path="/relatorios"
          element={
            <ProtectedRoute allowedRoles={["seller", "admin"]}>
              <Reports />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <HomeParcialAdmin />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cadastro-ferrovelho"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <CadastroFerrosVelhos />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cadastro-representante"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <CadastroRepresentante />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
