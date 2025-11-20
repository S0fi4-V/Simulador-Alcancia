document.getElementById('btnAhorrar').addEventListener("click", ahorrar);
document.getElementById('btnRetirar').addEventListener("click", retirar);

let saldoF = 0;
let cantidad = 0;

function mostrarSaldo() {
    document.getElementById('resumen').innerHTML = `El Saldo Actual es: <strong>$${saldoF}</strong>`;
}

function ahorrar() {
    cantidad = parseInt(document.getElementById('ahorro').value);
    saldoF += cantidad;
    mostrarSaldo();

    const ahorro = {cantidad, saldoF };
    let ahorros = JSON.parse(localStorage.getItem("ahorros")) || [];
    ahorros.push(ahorro);

    localStorage.setItem("ahorros", JSON.stringify(ahorros));

    document.getElementById('ahorro').value = "";
    resumenAhorro();
}

function retirar() {
    cantidad = parseInt(document.getElementById('retiro').value);

  if (saldoF < cantidad || saldoF == 0) {
    alert("Fondos Insuficientes");
    document.getElementById('retiro').value = "";
    return;
} if (cantidad < 0) {
    alert("No puedes retirar saldos negativos, ingresa una cantidad valida");
    document.getElementById('retiro').value = "";
    return;
} else if (saldoF > cantidad) {
    saldoF -= cantidad;
    mostrarSaldo();
}
    const actividad = {cantidad, saldoF};
    let actividades = JSON.parse(localStorage.getItem("actividades")) || [];
    actividades.push(actividad);

    localStorage.setItem("actividades", JSON.stringify(actividades));

    document.getElementById('retiro').value = "";
    resumenRetiro();
}


function resumenAhorro() {
    const listaA = document.getElementById('ahorros');
    const ahorro = JSON.parse(localStorage.getItem('ahorros')) || [];


    let tabla;
    tabla = `<table border="1">
        <tr>   
            <th>Ahorro</th>
            <th>Saldo Final</th>
        </tr>`;

    ahorro.forEach(u => {
        tabla += `<tr>
            <td>${u.cantidad}</td>
            <td>${u.saldoF}</td>
        </tr>`;
    });

    tabla += `</table>`;
    listaA.innerHTML = tabla;

}

function resumenRetiro() {
    const listaR = document.getElementById('actividades');
    const actividad = JSON.parse(localStorage.getItem('actividades')) || [];


    let tabla;
    tabla = `<table border="1">
        <tr>   
            <th>Retiro</th>
            <th>Saldo Final</th>
        </tr>`;

    actividad.forEach(u => {
        tabla += `<tr>
            <td>${u.cantidad}</td>
            <td>${u.saldoF}</td>
        </tr>`;
    });

    tabla += `</table>`;
    listaR.innerHTML = tabla;

}

