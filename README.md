# 🍰 Captady

Aplicación web desarrollada como proyecto de portafolio que simula una pastelería virtual especializada en tortas y cupcakes.

Captady permite explorar un catálogo de productos, interactuar con un asistente virtual basado en Inteligencia Artificial, agregar productos al carrito de compras y generar pedidos mediante WhatsApp.

---

## 📸 Vista previa

### Página principal

![Inicio](screenshots/inicio.png)

### Catálogo

![Catálogo 1](screenshots/catalogo1.png)
![Catálogo 2](screenshots/catalogo2.png)
![Catálogo 3](screenshots/catalogo3.png)

### Chatbot IA

![Chatbot 1](screenshots/chatbot1.png)
![Chatbot 2](screenshots/chatbot2.png)

### Carrito de compras y formulario de pedido

![Carrito y Formulario](screenshots/carrito_formulario.png)

### Pedido generado en WhatsApp

![WhatsApp](screenshots/whatsapp.png)
![WhatsApp 1](screenshots/whatsapp1.png)

---

## ✨ Funcionalidades

- Catálogo dinámico cargado desde JSON.
- Búsqueda de productos.
- Filtrado por categorías.
- Modal con detalles del producto.
- Carrito de compras.
- Persistencia mediante LocalStorage.
- Chatbot con Inteligencia Artificial utilizando OpenRouter.
- Memoria de conversación en el chatbot.
- Recomendación automática de productos.
- Visualización automática de imágenes cuando la IA recomienda un producto.
- Agregar productos al carrito directamente desde el chatbot.
- Formulario de pedido.
- Generación automática del pedido para WhatsApp.

---

## 🛠 Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6)
- JSON
- LocalStorage
- OpenRouter API
- Git
- GitHub

---

## 📂 Estructura del proyecto

```
Captady/
│
├── assets/
│   ├── css/
│   ├── icons/
│   ├── images/
│   └── js/
│
├── data/
│   └── productos.json
│
├── screenshots/
│
├── index.html
└── README.md
```

---

## 🚀 Cómo ejecutar el proyecto

1. Clonar el repositorio.

```
git clone URL_DEL_REPOSITORIO
```

2. Abrir el proyecto en Visual Studio Code.

3. Abrir `index.html` utilizando la extensión **Live Server** de Visual Studio Code.

---

## ⚙️ Configuración

Para utilizar todas las funcionalidades del proyecto es necesario realizar dos configuraciones:

### 1. Configurar la API Key de OpenRouter

El chatbot utiliza la API de OpenRouter para generar respuestas mediante Inteligencia Artificial.

En el archivo:

```text
assets/js/config.js
```

reemplaza:

```javascript
const API_KEY = "";
```

por tu propia clave:

```javascript
const API_KEY = "TU_API_KEY_DE_OPENROUTER";
```

Puedes obtener una API Key gratuita creando una cuenta en OpenRouter.

---

### 2. Configurar el número de WhatsApp

Para que el botón **Finalizar pedido** y la sección **Contacto** funcionen correctamente, reemplaza el número de ejemplo por el número del negocio.

**En `assets/js/app.js`:**

```javascript
const numeroWhatsApp = "593xxxxxxxxx";
```

**Y en `index.html`:**

```html
<a
    href="https://wa.me/593xxxxxxxxx"
    target="_blank"
    class="btn"
>
    Contactar por WhatsApp
</a>
```

Reemplaza `593xxxxxxxxx` por el número del negocio en formato internacional (sin el signo `+`).

**Ejemplo para Ecuador:**

```text
593987654321
```

> **Nota:** Por motivos de seguridad, este repositorio utiliza una API Key vacía y un número de WhatsApp de ejemplo. Antes de utilizar el proyecto, recuerda configurar ambos valores.

---

## 🔮 Mejoras futuras

- Panel de administración.
- Base de datos para productos y pedidos.
- Sistema de autenticación.
- Pasarela de pagos.
- Historial de pedidos.
- Personalización avanzada de tortas.

---

## 👩‍💻 Autora

**Lady Valeska Delgado Lainez**

Estudiante de Ingeniería en Sistemas de Información.

Universidad de Guayaquil.