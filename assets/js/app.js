
// VARIABLES DEL MODAL
const modal = document.getElementById("modal");
const modalNombre = document.getElementById("modal-nombre");
const modalDescripcion = document.getElementById("modal-descripcion");
const modalPrecio = document.getElementById("modal-precio");
const modalImagen = document.getElementById("modal-imagen");
const cerrarModal = document.getElementById("cerrar-modal");
const btnIA = document.getElementById("btn-ia");
const respuestaIA = document.getElementById("respuesta-ia");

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

     // Limpiar respuesta anterior de la IA
    respuestaIA.textContent = "";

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
btnIA.addEventListener("click", async () => {
    if (!productoActual) return;
    respuestaIA.textContent = "🍰 Preparando una recomendación...";
    const respuesta = await preguntarIA(
        `Actúa como un asesor de una pastelería.
        Producto: ${productoActual.nombre}
        Descripción: ${productoActual.descripcion}
        Precio: $${productoActual.precio}
        Escribe una recomendación corta y amigable para un cliente.`
    );

    respuestaIA.innerHTML = respuesta.replace(/\n/g, "<br>");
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

// PREGUNTAR A LA IA
async function preguntarIA(mensaje) {
    try {
        const respuesta = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",

                headers: {
                    "Authorization": `Bearer ${API_KEY}`,
                    "HTTP-Referer": "http://localhost",
                    "X-Title": "Captady Pasteleria",
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    model: "nvidia/nemotron-3-ultra-550b-a55b:free",
                    messages: [
                        {
                            role: "system",
                            content:
                            `
                            Eres el asistente virtual de Captady,
                            una pastelería especializada en tortas
                            y cupcakes.

                            Responde de manera amable,
                            breve y utiliza emojis relacionados
                            con repostería.
                            `
                        },
                        {
                            role: "user",
                            content: mensaje
                        }
                    ]
                })
            }
        );

        const datos = await respuesta.json();

        console.log("Respuesta completa:", datos);

        if (!respuesta.ok) {
            console.log(
                "Error completo:",
                JSON.stringify(datos, null, 2)
            );

            alert(
                "La IA está ocupada, intenta nuevamente."
            );

            return;

        }

        const texto = datos.choices[0].message.content;

        console.log(
            "OpenRouter respondió:"
        );

        console.log(texto);
        return texto;

    } catch(error) {
        console.error(
            "Error conectando con IA:",
            error
        );

    }

}


