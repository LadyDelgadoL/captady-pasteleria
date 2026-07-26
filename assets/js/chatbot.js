let historialConversacion = [];
let productosChatbot = [];

const botonChat = document.getElementById("boton-chat");
const ventanaChat = document.getElementById("ventana-chat");
const cerrarChat = document.getElementById("cerrar-chat");

const entradaChat = document.getElementById("entrada-chat");
const enviarChat = document.getElementById("enviar-chat");
const mensajesChat = document.getElementById("mensajes-chat");

cargarProductosChatbot();

async function cargarProductosChatbot(){
    try{
        const respuesta = await fetch(
            "data/productos.json"
        );

        productosChatbot = await respuesta.json();

        console.log(
            "Productos cargados para IA:",
            productosChatbot
        );
    }catch(error){

        console.error(
            "Error cargando productos:",
            error
        );
    }

}

// ABRIR CHAT
function abrirChat(){
    ventanaChat.style.display = "block";
}

botonChat.addEventListener(
    "click",
    abrirChat
);

// CERRAR CHAT
cerrarChat.addEventListener(
    "click",
    () => {
        ventanaChat.style.display = "none";
    }
);

// ENVIAR MENSAJE
enviarChat.addEventListener(
    "click",
    enviarMensaje
);

function enviarMensajeAutomatico(texto){
    agregarMensaje(
        texto,
        "usuario"
    );

    historialConversacion.push({
        role:"user",
        content:texto
    });

    obtenerRespuestaIA();
}

// ENVIAR CON ENTER
entradaChat.addEventListener(
    "keypress",
    (e)=>{
        if(e.key === "Enter"){
            enviarMensaje();
        }
    }
);

function enviarMensaje(){
    const texto = entradaChat.value.trim();

    if(texto === ""){
        return;
    }

    agregarMensaje(
        texto,
        "usuario"
    );
    // Guardar mensaje del usuario
    historialConversacion.push({
        role:"user",
        content:texto
    });

    entradaChat.value="";

    // RESPUESTA IA
    obtenerRespuestaIA();
}

function agregarMensaje(texto,tipo){
    const div = document.createElement("div");

    div.classList.add(
        "mensaje",
        tipo
    );

    div.innerHTML = formatoMensaje(texto);

    if(tipo === "ia" && texto !== "🍰 Escribiendo..."){
        agregarImagenProducto(div,texto);
    }

    mensajesChat.appendChild(div);

    mensajesChat.scrollTop =
    mensajesChat.scrollHeight;

    return div;
}

function agregarBotonesAccion(){
    const contenedor = document.createElement("div");
    contenedor.classList.add("acciones-chat");

    // Botón seguir comprando
    const btnSeguir = document.createElement("button");

    btnSeguir.textContent = "🛍️ Seguir comprando";

    btnSeguir.classList.add("btn-chat");

    btnSeguir.addEventListener("click",()=>{
        agregarMensaje(
            "😊 ¡Perfecto! Sigue explorando nuestro catálogo. Estoy aquí si necesitas una recomendación 🍰",
            "ia"
        );

        contenedor.remove();
    });

    // Botón finalizar
    const btnFinalizar = document.createElement("button");
    btnFinalizar.textContent = "💳 Finalizar pedido";
    btnFinalizar.classList.add("btn-chat");

    btnFinalizar.addEventListener("click",()=>{
        agregarMensaje(
            "🎉 ¡Excelente! Revisa tu carrito y pulsa 'Finalizar pedido' para completar tu compra. ¡Gracias por elegir Captady! 🍰",
            "ia"
        );

        panelCarrito.classList.add("activo");
        contenedor.remove();

    });

    contenedor.appendChild(btnSeguir);

    contenedor.appendChild(btnFinalizar);

    mensajesChat.appendChild(contenedor);

    mensajesChat.scrollTop =
    mensajesChat.scrollHeight;

}

function agregarImagenProducto(div,texto){
    console.log(
        "Texto recibido para imagen:",
        texto
    );

    const textoLimpio = texto
        .replace(/\*/g, "")
        .replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, " ")
        .replace(/\s+/g, " ")
        .toLowerCase();

    let productosEncontrados = [];

    productosChatbot.forEach(producto => {
        const nombreProducto =
        producto.nombre.toLowerCase();

        if(textoLimpio.includes(nombreProducto)){
            productosEncontrados.push(producto);
        }

    });

    console.log(
        "Productos detectados:",
        productosEncontrados
    );

    // Si menciona más de un producto,
    // asumimos que es catálogo
    if(productosEncontrados.length > 1){
        console.log(
            "Es una lista de productos, no mostrar imagen"
        );
        return;
    }

    // Si encontró exactamente uno,
    // muestra su imagen
    if(productosEncontrados.length === 1){
        const producto =
        productosEncontrados[0];

        console.log(
            "Producto recomendado:",
            producto.nombre
        );

        const img = document.createElement("img");

        img.src = producto.imagen;
        img.alt = producto.nombre;
        img.classList.add(
            "imagen-chat"
        );

        div.appendChild(img);

        // BOTÓN AGREGAR AL CARRITO
        const btn = document.createElement("button");
        btn.textContent = "🛒 Agregar al carrito";
        btn.classList.add("btn-chat-carrito");

        btn.addEventListener("click", () => {
            agregarAlCarrito(producto.id);
            btn.textContent = "✅ Agregado";
            btn.disabled = true;

            agregarMensaje(
                `✅ ¡${producto.nombre} se agregó a tu carrito!
                ¿Quieres seguir viendo más productos o finalizar tu pedido? 😊`,
                "ia"
            );

            agregarBotonesAccion();
        });

        div.appendChild(btn);
    }
}

function formatoMensaje(texto){
    return texto
        // Imágenes Markdown ![texto](ruta)
        .replace(
            /!\[(.*?)\]\((.*?)\)/g,
            '<img src="$2" alt="$1" class="imagen-chat">'
        )
        // negritas **texto**
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        // títulos ### texto
        .replace(/^### (.*$)/gm, "<h4>$1</h4>")
        // saltos de línea
        .replace(/\n/g, "<br>")
        //listas
        .replace(/^\* (.*$)/gm, "• $1");
}

async function obtenerRespuestaIA(){
    const mensajeEscribiendo = agregarMensaje(
        "🍰 Escribiendo...",
        "ia"
    );

    try{
        const respuesta = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method:"POST",

                headers:{
                    "Authorization": `Bearer ${API_KEY}`,
                    "HTTP-Referer":"http://localhost",
                    "X-Title":"Captady Pasteleria",
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    model:
                    "nvidia/nemotron-3-ultra-550b-a55b:free",

                    messages:[

                        {
                            role:"system",

                            content:
                            `
                            Eres el asistente virtual de Captady,
                            una pastelería especializada en tortas y cupcakes.

                            Tu función es ayudar a los clientes
                            a elegir productos.

                            IMPORTANTE:
                            Solo puedes recomendar productos
                            que aparezcan en el catálogo enviado.
                            No inventes productos,
                            precios ni sabores.
                            - No escribas rutas de imágenes.
                            - No uses Markdown de imágenes.
                            - Nunca escribas "Imagen:" o "Imagen de referencia".
                            - Nunca escribas archivos como assets/images/... o .jpg.
                            - El sistema mostrará automáticamente las imágenes del producto.
                            - Cuando menciones un producto, escribe exactamente su nombre.
                            - Usa siempre el símbolo "$" para los precios. Nunca uses €, S/ ni otra moneda.

                            Catálogo disponible:

                            ${JSON.stringify(productosChatbot)}

                            Responde de manera amable,
                            cercana y usando emojis.
                            `
                        },

                        ...historialConversacion
                    ]
                })
            }
        );

        const datos = await respuesta.json();

        console.log("Respuesta OpenRouter:", datos);

        mensajeEscribiendo.remove();
        if(!respuesta.ok){
            console.error(
                "Error de OpenRouter:",
                datos
            );

            agregarMensaje(
                "😢 Nuestro asistente está tomando un pequeño descanso. Intenta nuevamente en unos minutos 🍰✨",
                "ia"
            );
            return;
        }

        mensajeEscribiendo.remove();
        if(!datos.choices || datos.choices.length === 0){
            console.error(
                "No llegó respuesta de la IA:",
                datos
            );

            agregarMensaje(
                "No pude obtener una respuesta 😢. Intenta nuevamente.",
                "ia"
            );
            return;
        }

        const textoIA =
        datos.choices[0].message.content;

        mensajeEscribiendo.remove();

        agregarMensaje(
            textoIA,
            "ia"
        );

        // Guardar respuesta de la IA
        historialConversacion.push({
            role:"assistant",
            content:textoIA
        });

    }catch(error){
        console.error(
            "Error de conexión:",
            error
        );

        mensajeEscribiendo.remove();
        agregarMensaje(
            "Ocurrió un error conectando con la IA 😢, escribe nuevamente tu petición.",
            "ia"
        );
    }

}

const abrirChatMenu =
document.getElementById("abrir-chat-menu");

abrirChatMenu.addEventListener(
    "click",
    (e)=>{
        e.preventDefault();
        abrirChat();
    }
);