import { Routes, Route } from 'react-router-dom';
import HomeFerroVelho from '../pages/HomeFerroVelho';
import Login from '../pages/Login';
import LoginMecanico from '../pages/LoginMecanico';
import ProtectedRoute from './ProtectedRoute';
import NotFound from '../pages/NotFound';
import Layout from '../layouts/Layout';
import CadastroFerrosVelhos from '../pages/cadastroFerroVelho/cadastroFerroVelhos';
import CadastroRepresentante from '../pages/cadastroRepresentante/cadastroRepresentante';
import MeuEstoque from "../pages/MeuEstoque";
import HomeParcialAdmin from "../pages/HomeParcialAdmin";
import CadastroCarro from "../pages/cadastroCarro/cadastroCarro";
import Componentetabela from "../components/CarPartsTable/index";

const AppRoutes = () => {

  // Dados de exemplo para as peças (parts)
  const sampleParts = [
    { id: 'EL-00456', name: 'Engine Toyota 2JZ', status: 'Vendido', price: '500', date: '20/11/2024' },
    { id: 'EL-00455', name: 'Painel Toyota Supra', status: 'Em Estoque', price: '200', date: '21/10/2024' },
    { id: 'EL-00454', name: 'Farol Supra 1999', status: 'Em Estoque', price: '100', date: '22/09/2024' },
    { id: 'EL-00453', name: 'Capo Supra', status: 'Vendido', price: '160', date: '23/08/2024' },
    { id: 'EL-00452', name: 'Porta Supra 1999', status: 'Vendido', price: '130', date: '24/07/2024' }
  ];

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/mecanico" element={<LoginMecanico />} />
        <Route path="/" element={<Login />} />
        
        <Route
          path="/home"
          element={
            <ProtectedRoute allowedRoles={["seller", "admin"]}>
              <HomeFerroVelho />
            </ProtectedRoute>
          }
        />
        
        {/* Rota para visualização temporária do componente */}
        <Route
          path="/tabelinha"
          element={
            <Componentetabela
              parts={sampleParts}
              carName="Toyota Supra GT"
              carYear="1999"
              purchaseDate="6 de Agosto de 2024"
              totalRegisteredParts={7}
              totalSoldParts={3}
              cost="2.000,00"
              expectedReturn="3.686,00"
              currentReturn="-1.086,00"
            />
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

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
