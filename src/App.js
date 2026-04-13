import { useState, useEffect } from "react";
import AgregarGanado from "./components/AgregarGanado";
import "./App.css";

function App() {

const [ganado, setGanado] = useState(() => {
  const guardado = localStorage.getItem("ganado");
  return guardado ? JSON.parse(guardado) : [];
});

const [buscar, setBuscar] = useState("");

useEffect(() => {
  localStorage.setItem("ganado", JSON.stringify(ganado));
}, [ganado]);

const eliminar = (index) => {
  const nuevaLista = ganado.filter((_, i) => i !== index);
  setGanado(nuevaLista);
};

const limpiar = () => {
  setGanado([]);
};

const formato = (numero) => {
  return Number(numero).toLocaleString();
};

const totalGanancia = ganado.reduce(
  (total, item) => total + Number(item.ganancia || 0),
  0
);

const totalInversion = ganado.reduce(
  (total, item) => total + Number(item.precioCompra || 0),
  0
);

return (
  <div className="container">
    <h1 className="titulo">🐄 Sistema de Gestión Ganadera</h1>

    <div className="formulario">
      <AgregarGanado ganado={ganado} setGanado={setGanado} />
    </div>

    <input
      type="text"
      placeholder="Buscar ganado..."
      value={buscar}
      onChange={(e)=>setBuscar(e.target.value)}
    />

    <h2>Lista de Ganado</h2>

    {ganado
    .filter(item => 
    item.nombre.toLowerCase().includes(buscar.toLowerCase())
    )
    .map((item, index) => (
      <div className="card" key={index}>
        <p>Nombre: {item.nombre}</p>
        <p>Peso: {item.peso} kg</p>
        <p>Peso Final: {item.pesoFinal} kg</p>
        <p>Fecha: {item.fecha}</p>
        <p>Compra: ${formato(item.precioCompra)}</p>
        <p>Venta: ${formato(item.precioVenta)}</p>
        <p>Ganancia: ${formato(item.ganancia)}</p>

        <button onClick={() => eliminar(index)}>
          Eliminar
        </button>
      </div>
    ))}

    <div className="total">
      <h2>Total Ganancia: ${formato(totalGanancia)}</h2>
      <h3>Total Inversión: ${formato(totalInversion)}</h3>
      <h3>Total Animales: {ganado.length}</h3>

      <button onClick={limpiar}>
        Limpiar Todo
      </button>
    </div>

  </div>
);
}

export default App;