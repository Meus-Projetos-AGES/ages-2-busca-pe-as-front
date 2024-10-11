import { Routes, Route } from 'react-router-dom';
import HomeFerroVelho from '../pages/HomeFerroVelho';
import Login from '../pages/Login';
import LoginMecanico from '../pages/LoginMecanico';
import CadastroMecanico from '../pages/cadastroMecanico1';
import CadastroMecanico2 from '../pages/cadastroMecanico2';
import CadastroMecanico3 from '../pages/cadastroMecanico3';
import ProtectedRoute from './ProtectedRoute';
import NotFound from '../pages/NotFound';
import Layout from '../layouts/Layout';
import CadastroFerrosVelhos from '../pages/cadastroFerroVelho/cadastroFerroVelhos';
import CadastroRepresentante from '../pages/cadastroRepresentante/cadastroRepresentante';
import MeuEstoque from "../pages/MeuEstoque";
import HomeParcialAdmin from "../pages/HomeParcialAdmin";
import CadastroCarro from "../pages/cadastroCarro/cadastroCarro";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Exemplo de rota pública */}
        <Route path="/mecanico-cadastro3" element={<CadastroMecanico3 />} />
        <Route path="/mecanico-cadastro2" element={<CadastroMecanico2 />} />
        <Route path="/mecanico-cadastro" element={<CadastroMecanico />} />
        <Route path="/mecanico" element={<LoginMecanico />} />
        <Route path="/" element={<Login />} />
        
        {/* <Route path="/cad" element={<CadastroCarro />} /> */}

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
          path="/meu-estoque"
          element={
            <ProtectedRoute allowedRoles={["seller", "admin"]}>
              <MeuEstoque />
            </ProtectedRoute>
          }
        />

        <Route
          path="/parcial-admin"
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


        {/* Exemplo de rota catch all e não autorizada */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
