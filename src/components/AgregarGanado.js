import { useState } from "react";

function AgregarGanado({ ganado, setGanado }) {
  const [nombre, setNombre] = useState("");
  const [peso, setPeso] = useState("");
  const [precioCompra, setPrecioCompra] = useState("");
  const [precioVenta, setPrecioVenta] = useState("");

  const guardar = () => {
    const nuevo = {
      nombre,
      peso,
      precioCompra,
      precioVenta,
      ganancia: Number(precioVenta) - Number(precioCompra),
    };

    setGanado([...ganado, nuevo]);

    setNombre("");
    setPeso("");
    setPrecioCompra("");
    setPrecioVenta("");
  };

  return (
    <div>
      <h2>Registrar Ganado</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Peso"
        value={peso}
        onChange={(e) => setPeso(e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Precio Compra"
        value={precioCompra}
        onChange={(e) => setPrecioCompra(e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Precio Venta"
        value={precioVenta}
        onChange={(e) => setPrecioVenta(e.target.value)}
      />

      <br />

      <button onClick={guardar}>Guardar</button>
    </div>
  );
}

export default AgregarGanado;