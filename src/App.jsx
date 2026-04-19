import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Accueil from "./pages/Accueil";
import AvocatsDisponible from "./pages/AvocatsDisponible";
import Presse from "./pages/Presse";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout.jsx";
import VosDroits from "./pages/VosDroits";
import ServicesJuridique from "./pages/ServicesJuridique";
import Apropos from "./pages/Apropos";
// import Banner from "./components/Banner.jsx";
import PrivateRoute from "./pages/PrivateRoute";
import DashboardPage from "./pages/DashboardPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
// import LoginPage from "./pages/LoginPage.jsx";
import AgentIAPage from "./components/AgentIA.jsx";
import Login from "./pages/Login";
import AvocatDashboardPage from "./pages/AvocatDashboardPage.jsx";

const App = () => {
  return (
    
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Accueil />} />
          <Route path="avocats" element={<AvocatsDisponible />} />
          <Route path="presse" element={<Presse />} />
          <Route path="droits/:id" element={<VosDroits />} />
          <Route path="services" element={<ServicesJuridique />} />
          <Route path="apropos" element={<Apropos />} />
          <Route path="ia" element={<AgentIAPage />} />
          {/* <Route path="banner" element={<Banner />} /> */}
          <Route path="AvocatDashboardPage" element={< AvocatDashboardPage/>} />
           <Route path="dashboard" element={
          <DashboardPage />
          } /> 

           {/* Auth routes en dehors du Layout */}
        {/* <Route path="/login" element={<LoginPage />} /> */}
        <Route path="login" element={<Login />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* 404 */}
        <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    
  );
};

export default App;
