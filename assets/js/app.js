
// VARIABLES DEL MODAL
const modal = document.getElementById("modal");
const modalNombre = document.getElementById("modal-nombre");
const modalDescripcion = document.getElementById("modal-descripcion");
const modalPrecio = document.getElementById("modal-precio");
const modalImagen = document.getElementById("modal-imagen");
const cerrarModal = document.getElementById("cerrar-modal");
const btnIA = document.getElementById("btn-ia");
const modalPedido = document.getElementById("modal-pedido");
const cerrarPedido = document.getElementById("cerrar-pedido");
const enviarPedido = document.getElementById("enviar-pedido");

// VARIABLES
const contenedor = document.getElementById("contenedor-productos");
const buscador = document.getElementById("buscador");
const botonesFiltro = document.querySelectorAll(".filtro");
const contadorCarrito = document.getElementById("contador-carrito");
const panelCarrito = document.getElementById("panel-carrito");
const cerrarPanel = document.getElementById("cerrar-panel");
const iconoCarrito = document.querySelector(".carrito-icono");
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");
const btnFinalizar = document.getElementById("btn-finalizar");
const clienteNombre = document.getElementById("cliente-nombre");
const clienteTelefono = document.getElementById("cliente-telefono");
const fechaEvento = document.getElementById("fecha-evento");
const tipoEvento = document.getElementById("tipo-evento");
const detallesPedido = document.getElementById("detalles-pedido");

let productos = [];
let carrito = [];
let productoActual = null;

// CARGAR PRODUCTOS
cargarProductos();
cargarCarrito();

buscador.addEventListener("input", buscarProductos);

// FILTRAR POR CATEGORÍA
botonesFiltro.forEach(boton => {
    boton.addEventListener("click", () => {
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
function cargarProductos() {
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
function mostrarProductos(productos) {
    let tarjetas = "";
    productos.forEach(producto => {
        tarjetas += crearCard(producto);
    });

    contenedor.innerHTML = tarjetas;

    agregarEventos();
}


// CREAR TARJETA
function crearCard(producto) {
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

            <button
                class="btn-carrito"
                data-id="${producto.id}">
                Agregar al carrito
            </button>
        </div>
    `;
}


// EVENTOS DE BOTONES
function agregarEventos() {
    const botones = document.querySelectorAll(".btn-card");
    const botonesCarrito = document.querySelectorAll(".btn-carrito");

    botones.forEach(boton => {
        boton.addEventListener(
            "click",
            () => {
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

    botonesCarrito.forEach(boton => {
        boton.addEventListener("click", () => {
            const id = Number(boton.dataset.id);
            agregarAlCarrito(id);
        });
    });

}

// ABRIR MODAL
function abrirModal(producto) {
    productoActual = producto;

    modalNombre.textContent = producto.nombre;
    modalDescripcion.textContent = producto.descripcion;
    modalPrecio.textContent = "$" + producto.precio;
    modalImagen.src = producto.imagen;

    modal.classList.remove("oculto");
}

// CERRAR MODAL
cerrarModal.addEventListener(
    "click",
    () => {
        modal.classList.add("oculto");
    }
);

// BOTÓN DE PREGUNTAR A LA IA
btnIA.addEventListener("click",()=>{
    if(!productoActual) return;
    abrirChat();
    enviarMensajeAutomatico(
        `Cuéntame sobre el/la ${productoActual.nombre}`
    );

    modal.classList.add("oculto");
});

// BUSCADOR
function buscarProductos() {
    const texto = buscador.value.toLowerCase();
    const resultados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );
    mostrarProductos(resultados);
}

// FILTRAR POR CATEGORÍA
function filtrarCategoria(categoria) {
    if (categoria === "Todos") {
        mostrarProductos(productos);
        return;
    }

    const resultado = productos.filter(producto =>
        producto.categoria === categoria
    );
    mostrarProductos(resultado);
}

//AGREGAR AL CARRITO
function agregarAlCarrito(id) {
    const existente = carrito.find(
        producto => producto.id === id
    );

    if (existente) {
        existente.cantidad++;
    } else {
        const producto = productos.find(
            p => p.id === id
        );

        carrito.push({
            ...producto,
            cantidad: 1
        });
    }

    actualizarContador();
    mostrarCarrito();
    guardarCarrito();
    console.log(carrito);
}

//DISMINUIR CANTIDAD DE PRODUCTOS EN EL CARRITO
function disminuirCantidad(id) {
    const producto = carrito.find(p => p.id === id);

    if (!producto) return;
    producto.cantidad--;

    if (producto.cantidad <= 0) {
        carrito = carrito.filter(p => p.id !== id);
    }

    actualizarContador();
    mostrarCarrito();
    guardarCarrito();
}

//ELIMINAR PRODUCTO DEL CARRITO
function eliminarProducto(id) {
    carrito = carrito.filter(
        producto => producto.id !== id
    );

    actualizarContador();
    mostrarCarrito();
    guardarCarrito();
}

//CONTAR CANTIDAD DE PRODUCTOS EN EL CARRITO
function actualizarContador() {
    let total = 0;
    carrito.forEach(producto => {
        total += producto.cantidad;
    });

    contadorCarrito.textContent = total;
}

//MSOTRAR CARRITO
function mostrarCarrito() {
    let html = "";
    let total = 0;

    carrito.forEach(producto => {
        total += producto.precio * producto.cantidad;
        html += `
        <div class="item-carrito">
            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="info-carrito">
                <h4>${producto.nombre}</h4>
                <p>$${producto.precio}</p>

                <div class="controles-carrito">
                    <button class="menos" data-id="${producto.id}">
                        -
                    </button>

                    <span>${producto.cantidad}</span>

                    <button class="mas" data-id="${producto.id}">
                        +
                    </button>

                    <button class="eliminar" data-id="${producto.id}">
                        🗑
                    </button>
                </div>
            </div>
        </div>
        `;
    });

    listaCarrito.innerHTML = html;
    totalCarrito.textContent = total;

    agregarEventosCarrito();

}

//agregarEVENTOS CARRITO
function agregarEventosCarrito() {
    // BOTÓN +
    document.querySelectorAll(".mas").forEach(boton => {
        boton.addEventListener("click", () => {
            const id = Number(boton.dataset.id);
            agregarAlCarrito(id);
        });
    });

    // BOTÓN -
    document.querySelectorAll(".menos").forEach(boton => {
        boton.addEventListener("click", () => {
            const id = Number(boton.dataset.id);
            disminuirCantidad(id);
        });

    });

    // BOTÓN ELIMINAR
    document.querySelectorAll(".eliminar").forEach(boton => {
        boton.addEventListener("click", () => {
            const id = Number(boton.dataset.id);
            eliminarProducto(id);
        });
    });

}

//GUARDAR CARRITO EN LOCALSTORAGE
function guardarCarrito() {
    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );
}

function cargarCarrito() {
    const datos = localStorage.getItem("carrito");
    if (datos) {
        carrito = JSON.parse(datos);
        actualizarContador();
        mostrarCarrito();
    }
}

// ABRIR PANEL DEL CARRITO
iconoCarrito.addEventListener("click", () => {
    panelCarrito.classList.add("activo");
});

// CERRAR PANEL DEL CARRITO
cerrarPanel.addEventListener("click", () => {
    panelCarrito.classList.remove("activo");
});

/* FINALIZAR PEDIDO POR WHATSAPP
btnFinalizar.addEventListener("click", () => {
    if(carrito.length === 0){
        alert("Tu carrito está vacío");
        return;
    }

    let mensaje = 
    "Hola Captady\n\n" +
    "Quiero realizar este pedido:\n\n";

    carrito.forEach(producto => {
        mensaje += 
        `${producto.nombre}\n` +
        `Cantidad: ${producto.cantidad}\n` +
        `Precio: $${producto.precio}\n\n`;

    });

    mensaje += 
    `Total: $${calcularTotal()}\n\n` +
    "Gracias.";

    const numeroWhatsApp = "593988300947";
    const parametros = new URLSearchParams();

    parametros.append(
        "text",
        mensaje
    );

    const url =
    `https://wa.me/${numeroWhatsApp}?${parametros.toString()}`;

    window.open(url, "_blank");

});*/

function calcularTotal(){
    let total = 0;
    carrito.forEach(producto => {
        total += producto.precio * producto.cantidad;
    });

    return total;
}

document.addEventListener(
    "click",
    (e)=>{

        if(e.target.id === "btn-finalizar"){

            if(carrito.length === 0){
                alert("Tu carrito está vacío");
                return;
            }

            modalPedido.classList.remove("oculto");

        }

    }
);

cerrarPedido.addEventListener(
    "click",
    ()=>{
        modalPedido.classList.add("oculto");
    }
);

enviarPedido.addEventListener(
    "click",
    ()=>{

        const nombre = clienteNombre.value.trim();
        const telefono = clienteTelefono.value.trim();


        if(nombre === "" || telefono === ""){
            alert(
                "Por favor completa tu nombre y teléfono"
            );
            return;
        }


        let mensaje = 
        "Hola Captady\n\n" +
        "Quiero realizar este pedido:\n\n";


        carrito.forEach(producto=>{

            mensaje +=
            `${producto.nombre}\n` +
            `Cantidad: ${producto.cantidad}\n` +
            `Precio: $${producto.precio}\n\n`;

        });


        mensaje +=
        `Total: $${calcularTotal()}\n\n` +
        "Datos del cliente:\n" +
        `Nombre: ${nombre}\n` +
        `Teléfono: ${telefono}\n` +
        `Fecha del evento: ${fechaEvento.value}\n` +
        `Tipo de evento: ${tipoEvento.value}\n` +
        `Detalles: ${detallesPedido.value || "Ninguno"}\n\n` +
        "Gracias.";

        // Reemplazar por el número de WhatsApp del negocio
        const numeroWhatsApp = "593XXXXXXXXX";


        const url =
        `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;


        window.open(
            url,
            "_blank"
        );

        //lIMPIAR CARRITO Y FORMULARIO
        carrito = [];

        guardarCarrito();
        actualizarContador();
        mostrarCarrito();

        clienteNombre.value = "";
        clienteTelefono.value = "";
        fechaEvento.value = "";
        tipoEvento.value = "Cumpleaños";
        detallesPedido.value = "";

        modalPedido.classList.add("oculto");

    }
);