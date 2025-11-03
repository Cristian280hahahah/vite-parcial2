interface ArreglosProps {
    nombres: string[];
}

const Arreglos = ({ nombres }: ArreglosProps) => {
    return (
        <div>
            <h3>Lista de Nombres:</h3>
            <ul>
                {nombres.map((nombre, index) => (
                    <li key={index}>{nombre}</li>
                ))}
            </ul>
        </div>
    )
}

export default Arreglos