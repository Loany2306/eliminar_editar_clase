const btnAgregar = document.getElementById('btnAgregar');
const tableEstudiantes = document.getElementById('tablaEstudiantes');

let contador =1;

btnAgregar.addEventListener('click', function(){
    let nombre = document.getElementById('nombre').value;
    let cuenta = document.getElementById('cuentas').value;
    let carrera = document.getElementById('carrera').value;

    if(nombre === '' || cuenta === '' || carrera === ''){
        alert('Por favor, complete todos los campos');
        return;
    }


    let nuevaFila = document.createElement('tr');
    nuevaFila.innerHTML = `
        <td>${contador}</td>
        <td>${nombre}</td>
        <td>${cuenta}</td>
        <td>${carrera}</td>
        <td>
        <button onclick="btnEditar(this)">Editar</button>
        <button onclick="btnEliminar(this)">Eliminar Fila</button>
        </td>

    `;
    tablaEstudiantes.appendChild(nuevaFila);
    contador++; 

    document.getElementById('nombre').value = '';
    document.getElementById('cuentas').value = '';
    document.getElementById('carrera').value = '';

});

function btnEditar(boton) {
    let fila = boton.closest("tr");

    let celdaNombre = fila.cells[1];
    let celdaCuenta = fila.cells[2];
    let celdaCarrera = fila.cells[3];
    let btnEliminar = fila.getElementsByTagName('button')[1];

    if (boton.textContent === "Editar") {
        celdaNombre.innerHTML  = `<input type="text" value="${celdaNombre.textContent}">`;
        celdaCuenta.innerHTML  = `<input type="text" value="${celdaCuenta.textContent}">`;
        celdaCarrera.innerHTML = `<input type="text" value="${celdaCarrera.textContent}">`;

        boton.textContent = "Guardar";
        btnEliminar.textContent = "Cancelar"; 
    } else {
        let nuevonombre = celdaNombre.querySelector("input").value;
        let nuevacuenta = celdaCuenta.querySelector("input").value;
        let nuevacarrera = celdaCarrera.querySelector("input").value;

        celdaNombre.textContent = nuevonombre;
        celdaCuenta.textContent = nuevacuenta;
        celdaCarrera.textContent = nuevacarrera;

        boton.textContent = "Editar";
        btnEliminar.textContent = "Eliminar Fila";
    }
}

function btnEliminar(boton) {
    let fila = boton.closest("tr");

    if (boton.textContent === "Cancelar") {
        let celdaNombre = fila.cells[1];
        let celdaCuenta = fila.cells[2];
        let celdaCarrera = fila.cells[3];
        let btnEditar = fila.getElementsByTagName('button')[0];

        celdaNombre.textContent = celdaNombre.querySelector("input").defaultValue;
        celdaCuenta.textContent = celdaCuenta.querySelector("input").defaultValue;
        celdaCarrera.textContent = celdaCarrera.querySelector("input").defaultValue;

        btnEditar.textContent = "Editar";
        boton.textContent = "Eliminar Fila";
        
        return; 
    }

    if (confirm("¿Está seguro de que desea eliminar este estudiante?")) {
        fila.remove();
    }
}