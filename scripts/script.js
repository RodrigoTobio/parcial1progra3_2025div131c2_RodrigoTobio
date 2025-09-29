
// EJERCICIO 1
const frutas = [
    { id: 1, nombre: 'arandano', precio: 5000, imagen: 'img/arandano.jpg' },
    { id: 2, nombre: 'banana', precio: 1000, imagen: 'img/banana.jpg' },
    { id: 3, nombre: 'frambuesa', precio: 4000, imagen: 'img/frambuesa.png' },
    { id: 4, nombre: 'frutilla', precio: 3000, imagen: 'img/frutilla.jpg' },
    { id: 5, nombre: 'kiwi', precio: 2000, imagen: 'img/kiwi.jpg' },
    { id: 6, nombre: 'mandarina', precio: 1500, imagen: 'img/mandarina.jpg' },
    { id: 7, nombre: 'manzana', precio: 1500, imagen: 'img/manzana.jpg' },
    { id: 8, nombre: 'naranja', precio: 2000, imagen: 'img/naranja.jpg' },
    { id: 9, nombre: 'pera', precio: 2500, imagen: 'img/pera.jpg' },
    { id: 10, nombre: 'anana', precio: 3000, imagen: 'img/anana.jpg' },
    { id: 11, nombre: 'pomelo-amarillo', precio: 2500, imagen: 'img/pomelo-amarillo.jpg' },
    { id: 12, nombre: 'pomelo-rojo', precio: 2500, imagen: 'img/pomelo-rojo.jpg' },
    { id: 13, nombre: 'sandia', precio: 4000, imagen: 'img/sandia.jpg' }
];

// Array donde guardo elementos del carrito
let carrito = [];

//Copia del objeto, lo uso para restaurar luego de los filtrados
let frutasFiltradas = [...frutas];

// EJERCICIO 2
// Objeto con datos del alumno
const datosAlumno = {nombre:"Rodrigo", apellido:"Tobio", dni:"33774724"}

//Esta funcion muestra datos del alumno por consola y dibuja en el nav Nombre y Apellido
function imprimirDatosAlumno() {
    // Pedido en el punto 2 dibujar nombre y apellido en el nav del html y tambien por consola
    console.log(`Alumno: ${datosAlumno.nombre} ${datosAlumno.apellido}, DNI: ${datosAlumno.dni}`);

    const nombreElemento = document.getElementById('nombre-alumno');
    nombreElemento.textContent = `${datosAlumno.nombre} ${datosAlumno.apellido}`;

}

// Funcion de inicialización pedida
function init(){
    // Imprimir datos del alumno pedido en ejercicio 2
    imprimirDatosAlumno();

    // Funcion para cargar el carrito desde el localStorage
    cargarCarrito();

    // Muestro productos iniciales
    mostrarProductos();
    
    // Actualizar contador del carrito
    actualizarContador();
}

/////////////////
// EJERCICIO 3 //
/////////////////


// En esta funcion agregamos dinamicamente los productos al div con id contenedor-productos
// Lo que hago es generar un string con todo en contenido concatenando atraves del foreach
// y luego lo agrego al html con innerHTML del string generado
function mostrarProductos() {
    const contenedorProductos = document.getElementById('contenedor-productos');
    
    let htmlProductos = "";
    
    // Usar frutasFiltradas para mostrar productos
    frutasFiltradas.forEach(fruta => {
        htmlProductos += `
            <div class="card-producto">
                <img src="${fruta.imagen}" alt="${fruta.nombre}">
                <h3>${fruta.nombre}</h3>
                <p>$${fruta.precio}</p>
                <button onclick="agregarAlCarrito(${fruta.id})" class="agregar-carrito">Agregar al carrito</button>
            </div>
        `;
    });

    // Inserto string con elementos
    contenedorProductos.innerHTML = htmlProductos;
}

/////////////////
// EJERCICIO 4 //
/////////////////

// Esta funcion se dispara con un event listener de tipo 'input' al final del documento 
// Primero obtengo el texto ingresado en el input y lo hago minuscula para evitar problemas
// Luego filtro segun texto ingresado en el else (tambien lo hago minuscula)
function filtrarProductos() {
    const inputFiltro = document.getElementById('filtro-input').value.toLowerCase();
    
    if (inputFiltro === '') {
        // Mostrar todas las frutas cuando no hay filtro
        frutasFiltradas = [...frutas];
    } else {
        // Frutas que coincidan con el texto ingresado
        frutasFiltradas = frutas.filter(fruta => 
            fruta.nombre.toLowerCase().includes(inputFiltro)
        );
    }
    
    // Actualizo la visualizacion
    mostrarProductos();
}


/////////////////
// EJERCICIO 5 //
/////////////////

// Agrega una fruta al carrito en caso de no estar en el mismo
function agregarAlCarrito(id) {

    // console.log(id);
    // Buscar la fruta por id recibido
    const fruta = frutas.find(fruta => fruta.id === id);

    // Me fijo si ya esta en el carrito
    const banderaExiste = carrito.find(item => item.id === id);
    
    // Si no la encuentra en el carrito, la agrego
    if (!banderaExiste) {
        carrito.push({id: fruta.id, nombre: fruta.nombre, precio: fruta.precio});
    }
    
    // Imprimo por consola el carrito
    console.log("=========================\nCarrito:");
    carrito.forEach((fruta) => console.log(`${fruta.nombre}, Precio: $${fruta.precio}`))
    
    // Actualizo la visualizacion
    mostrarCarrito();
    actualizarContador();
    guardarCarrito();
}

// Agrego el contenido del carrito en la interfaz
// Genero un string con todos los elementos y luego lo inserto en el html(innerHTML)
// Calculo el total recorriendo el carrito con foreach y lo inserto en el html
function mostrarCarrito() {
    const listaCarrito = document.getElementById('lista-carrito');
    const carritoTotal = document.getElementById('carrito-total');
    
    // Aca manejo que el array del carrito este vacio
    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<li class="carrito-vacio">El carrito está vacío</li>';
        carritoTotal.style.display = 'none';
        return;
    }
    
    let htmlCarrito = "";

    // Genero string con los elementos
    // Agrego boton con funcion al hacer click que envia el id del producto
    carrito.forEach(item => {
        htmlCarrito += `
            <li class="bloque-item">
                <p class="nombre-item">${item.nombre} - $${item.precio}</p>
                <button class="boton-eliminar" onclick="eliminarProducto(${item.id})">Eliminar</button>
            </li>
        `;
    });
    
    // Inserto el string
    listaCarrito.innerHTML = htmlCarrito;
    
    // Calculo el total y lo inserto
    let total = 0;
    carrito.forEach(fruta => total += fruta.precio);
    carritoTotal.textContent = `Total: $${total}`;
    carritoTotal.style.display = 'block';
}

// Busca el indice de la fruta con el id dado
// Si lo encuentra lo elimina del array con slice
function eliminarProducto(id) {
    // Busco el indice de la fruta por el id enviado
    const indice = carrito.findIndex(fruta => fruta.id === id);
    
    // Verifico si lo encontro (distinto de -1 que es cuando no lo encuentra)
    if (indice !== -1) {
        // Elimino la fruta del carrito con splice usando su indice
        carrito.splice(indice, 1);
        
        // Actualizo la visualizacion
        mostrarCarrito();
        actualizarContador();
        guardarCarrito();
        
        console.log("Producto eliminado. Carrito");
    }
}

/////////////////
// EJERCICIO 6 //
/////////////////

// Almaceno el carrito en localStorage pasando previamente a string(JSON.stringify)
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Traigo el carrito desde el localStorage en el init 
// (por si existen productos previamente cuando se cargue la pagina)
// pedido en el tercer punto del ejercicio 7
function cargarCarrito() {
    // Traigo el carrito de localStorage
    const guardarCarrito = localStorage.getItem('carrito');

    // Verifico y luego los transformo(JSON.parse) y actualizo la visualización
    if (guardarCarrito) {
        carrito = JSON.parse(guardarCarrito);
        mostrarCarrito();
    }
}

/////////////////
// EJERCICIO 7 //
/////////////////

// Funcion para actualizar el contador de productos del carrito
// Lo ejecuto cada ves que se cambia algo del carrito (en otras funciones agregar y eliminar)
function actualizarContador() {
    const contadorProductos = document.getElementById('contador-productos');
    contadorProductos.textContent = carrito.length;
    
    // Actualizo visualizacion
    mostrarCarrito();
}

/////////////////
// EJERCICIO 8 //
/////////////////

// Ordena los productos segun el tipo (nombre o precio) usando sort
// Modifica el array y acutualiza la visualizacion con los cambios
function ordenarPor(tipo) {

    if (tipo === 'nombre') {

        frutasFiltradas.sort((a, b) => {
            // Ordeno alfabeticamente previamente convertido a minuscula
            if (a.nombre.toLowerCase() < b.nombre.toLowerCase()) return -1;
            if (a.nombre.toLowerCase() > b.nombre.toLowerCase()) return 1;

            return 0;
        });

    } else if (tipo === 'precio') {
        frutasFiltradas.sort((a, b) => a.precio - b.precio);
    }
    
    // Actualizo visualizacion segun tipo de ordenamiento elegido
    mostrarProductos();
}

/////////////////
// EJERCICIO 9 //
/////////////////

// Vacio el carrito metiendo un array vacio y lo guardo
function vaciarCarrito() {
    carrito = [];

    // Actualizo y guardo el carrito vacio
    mostrarCarrito();
    actualizarContador();
    guardarCarrito();

    console.log("Carrito vaciado");
}




// Inicialiazo
init();



// Apartado de eventListeners necesarios para el funcionamiento correcto

// Ejercicio 4 - Event listener para filtro de productos por input
document.getElementById('filtro-input').addEventListener('input', filtrarProductos);

// Ejercicio 8 - Event listeners para elegir tipo de ordenamiento al tocar el boton
document.getElementById('ordenar-nombre').addEventListener('click', () => ordenarPor('nombre'));
document.getElementById('ordenar-precio').addEventListener('click', () => ordenarPor('precio'));

// Ejercicio 9 - Event listener para vaciar el carrito
document.getElementById('vaciar-carrito').addEventListener('click', vaciarCarrito);