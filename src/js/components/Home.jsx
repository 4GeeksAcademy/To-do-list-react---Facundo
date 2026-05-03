import React, { useState } from "react";

const Home = () => {

	const [list, setList] = useState([]);
	const [input, setInput] = useState("")

	function handleClick() {
		setList([...list, input])
	}

	function handleDelete(indexToRemove) {
		setList(list.filter((_, index) => index !== indexToRemove));
	}

	return (
		<div className="text-center">
			<h1>Lista de tareas</h1>
			<div>
				<input id="tareas"
					value={input}
					onChange={(e) => { setInput(e.target.value) }}
					placeholder="Anota tu tarea..."
				/>
				<button onClick={handleClick}>Añadir</button>
			</div>
			{
				list.map((e, index) => {
					return (
						<div key={index} className="task-item">
							<span id="task">{e}</span>
							<button id="eliminar" onClick={() => handleDelete(index)}>Eliminar</button>
						</div>
					)
				})
			}
		</div>
	);
};

export default Home;
