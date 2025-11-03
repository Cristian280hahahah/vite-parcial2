
import { Nombre, Arreglos, Formulario, Mensaje, Calculadora } from "./componentes"

const App = () => {
  const listaNombres = ['Ana', 'Carlos', 'María', 'Pedro', 'Laura'];

  return (
    <div className="App">
      <h1>GUIA DE COMPONENTES BÁSICOS CON REACT</h1>
  <Nombre name="Juan" />
  <Arreglos nombres={listaNombres} />
  <Formulario valorinicial={2} />
  <Mensaje />
  <Calculadora />
    </div>
  )
}

export default App
