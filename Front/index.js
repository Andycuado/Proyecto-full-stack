const  API_URL = 'https://localhost:3000/api/equipos';

async function obtenerEquipos() {
    const res = await fetch(API_URL);
    const equpipos = await res.json();
    return equpipos;
}

async function CrearEquipo(data) {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    return await res.json();
}









async function  actualizarEquipo(id, data) {
    const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    return res.json();
}






















//Guardar o actualizar un equipo
datoForm.onsubmit = async (e) => {
    e.preventDefault();
    const data = { nombre_equipo: nombre.value };
    if (id_equipo.value) {
        await actualizarEquipo(id_equipo.value, data);
    } else {
        await CrearEquipo(data);
    }
    datoForm.reset();
    id_equipo.value = '';
    await mostrarEquipos();
}

//Cancelar