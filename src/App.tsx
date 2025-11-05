import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Inicio } from "./components/inico/Inicio";
import Menu from "./components/menu/Menu";
import Pedidos from "./components/pedidos/Pedidos";
import Doce from "./components/doce/Doce";
import Bebidas from "./components/bebidas/Bebidas";
import Pagar from "./components/pagar/Pagar";

export function App() {
  
  return (
    <Router>
      <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="menu" element={<Menu />} />
      <Route path="pedidos" element={<Pedidos />} />
      <Route path="doce" element={<Doce />} />
      <Route path="bebidas" element={<Bebidas />} />
      <Route path="pagar" element={<Pagar />} />
      </Routes>
    </Router>
  );
}
export default App;
