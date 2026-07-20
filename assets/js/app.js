
// VARIABLES DEL MODAL
const modal = document.getElementById("modal");
const modalNombre = document.getElementById("modal-nombre");
const modalDescripcion = document.getElementById("modal-descripcion");
const modalPrecio = document.getElementById("modal-precio");
const modalImagen = document.getElementById("modal-imagen");
const cerrarModal = document.getElementById("cerrar-modal");


// VARIABLES PRODUCTOS
const contenedor = document.getElementById("contenedor-productos");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".filtro");
let productos = [];

// CARGAR PRODUCTOS
cargarProductos();
buscador.addEventListener("input", buscarProductos);

// FILTRAR POR CATEGORÍA
botonesFiltro.forEach(boton => {
    boton.addEventListener("click", ()=>{
        // Quita la clase activo de todos los botones
        botonesFiltro.forEach(btn => {
            btn.classList.remove("activo");
        });

        // Agrega la clase activo al botón presionado
        boton.classList.add("activo");
        const categoria = boton.dataset.categoria;

        filtrarCategoria(categoria);
    });
});

// CARGAR PRODUCTOS DESDE JSON
function cargarProductos(){
    fetch("data/productos.json")
        .then(response => response.json())
        .then(data => {
            productos = data;
            mostrarProductos(productos);
        })

        .catch(error => {
            console.error(
                "Error al cargar productos:",
                error
            );
        });
}


// MOSTRAR PRODUCTOS
function mostrarProductos(productos){
    let tarjetas = "";
    productos.forEach(producto => {
        tarjetas += crearCard(producto);
    });

    contenedor.innerHTML = tarjetas;

    agregarEventos();
}


// CREAR TARJETA
function crearCard(producto){
    return `
        <div class="card">
            <img src="${producto.imagen}" 
                alt="${producto.nombre}">
            <h3>
                ${producto.nombre}
            </h3>
            <p>
                ${producto.descripcion}
            </p>
            <span class="precio">
                $${producto.precio}
            </span>
            
            <button 
                class="btn-card"
                data-id="${producto.id}">

                Ver detalles
            </button>
        </div>
    `;
}


// EVENTOS DE BOTONES
function agregarEventos(){
    const botones = document.querySelectorAll(".btn-card");
    botones.forEach(boton => {
        boton.addEventListener(
            "click",
            ()=>{
                const id = Number(
                    boton.dataset.id
                );

                const producto = productos.find(
                    p => p.id === id
                );

                abrirModal(producto);
            }
        );

    });

}

// ABRIR MODAL
function abrirModal(producto){
    modalNombre.textContent = producto.nombre;
    modalDescripcion.textContent =
        producto.descripcion;
    modalPrecio.textContent =
        "$" + producto.precio;
    modalImagen.src =
        producto.imagen;
    modal.classList.remove("oculto");
}

// CERRAR MODAL
cerrarModal.addEventListener(
    "click",
    ()=>{
        modal.classList.add("oculto");
    }
);

// BUSCADOR
function buscarProductos(){
    const texto = buscador.value.toLowerCase();
    const resultados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );
    mostrarProductos(resultados);
}

// FILTRAR POR CATEGORÍA
function filtrarCategoria(categoria){
    if(categoria === "Todos"){
        mostrarProductos(productos);
        return;
    }

    const resultado = productos.filter(producto =>
        producto.categoria === categoria
    );
    mostrarProductos(resultado);
}