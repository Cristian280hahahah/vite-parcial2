import { useState } from "react" //EJERCICIO 3

export const Formulrio = (props: {valorinicial: number}) => {
    const [conteo, setConteo] = useState(props.valorinicial)
    
    const incrementar = () => {
        setConteo(conteo + 2)
    }

    return (
        <section>
            <div>Siguiente numero par  {conteo}</div>
            <button onClick={incrementar}>Numero par</button>
            
        </section>
    )
}

export default Formulrio