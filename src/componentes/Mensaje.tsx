//EJERCICIO 4
import { useState } from 'react'
import type { ChangeEvent } from 'react'

const Mensaje = () => {
	const [texto, setTexto] = useState('')

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setTexto(e.target.value)
	}

	return (
		<div>
			<h3>Escribe un mensaje</h3>
			<input
				type="text"
				value={texto}
				onChange={handleChange}
				placeholder="Escribe aquí..."
			/>
			<p>Mensaje actual : {texto || 'vacío'}</p>
		</div>
	)
}

export default Mensaje



