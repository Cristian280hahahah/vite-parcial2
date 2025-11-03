// EJERCICIO5
import { useState } from "react";

function CalculadoraSimple() {
  const [numero1, setNumero1] = useState(0);
  const [numero2, setNumero2] = useState(0);
  const [resultado, setResultado] = useState(0);

  const sumar = () => {
    setResultado(numero1 + numero2);
  };

  const restar = () => {
    setResultado(numero1 - numero2);
  };

  return (
    <div>
      <h2>Calculadora Simple</h2>

      <input
        type="number"
        value={numero1}
        onChange={(e) => setNumero1(Number(e.target.value))}
        placeholder="Número 1"
      />

      <input
        type="number"
        value={numero2}
        onChange={(e) => setNumero2(Number(e.target.value))}
        placeholder="Número 2"
      />

      <div style={{ marginTop: "10px" }}>
        <button onClick={sumar}>Sumar</button>
        <button onClick={restar}>Restar</button>
      </div>

      <h3>Resultado: {resultado}</h3>
    </div>
  );
}

export default CalculadoraSimple;
