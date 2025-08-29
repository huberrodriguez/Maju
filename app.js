// -----------------------------
// Manejo del carrito
// -----------------------------
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function actualizarCarrito() {
    const listaCarrito = document.getElementById("lista-carrito");
    const totalCarrito = document.getElementById("total-carrito");
    if (!listaCarrito || !totalCarrito) return;

    listaCarrito.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {
        const li = document.createElement("li");
        li.textContent = `${item.nombre} - $${item.precio} x ${item.cantidad}`;
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "❌";
        btnEliminar.onclick = () => eliminarDelCarrito(index);
        li.appendChild(btnEliminar);
        listaCarrito.appendChild(li);
        total += item.precio * item.cantidad;
    });

    totalCarrito.textContent = `$${total}`;
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(nombre, precio) {
    const itemExistente = carrito.find(i => i.nombre === nombre);
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ nombre, precio, cantidad: 1 });
    }
    actualizarCarrito();
}

function eliminarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
}

// -----------------------------
// Pedido - Checkout
// -----------------------------
function finalizarCompra() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío");
        return;
    }
    window.location.href = "pedido.html";
}

function procesarPedido(e) {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const direccion = document.getElementById("direccion").value;
    const barrio = document.getElementById("barrio").value;
    const ciudad = document.getElementById("ciudad").value;
    const indicaciones = document.getElementById("indicaciones").value;
    const pago = document.getElementById("pago").value;

    // Generar número de pedido único
    const numeroPedido = "PED" + Date.now();

    const pedido = {
        numero: numeroPedido,
        cliente: nombre,
        direccion,
        barrio,
        ciudad,
        indicaciones,
        pago,
        carrito,
        estado: "Confirmado"
    };

    localStorage.setItem("pedido", JSON.stringify(pedido));
    localStorage.removeItem("carrito");

    alert("✅ Pedido confirmado. Número: " + numeroPedido);
    window.location.href = "seguimiento.html";
}

// -----------------------------
// Seguimiento automático
// -----------------------------
function iniciarSeguimiento() {
    const pedido = JSON.parse(localStorage.getItem("pedido"));
    if (!pedido) return;

    document.getElementById("numero-pedido").textContent = pedido.numero;

    const estados = ["Confirmado", "Preparando", "Despachado", "En camino", "Entregado"];
    let indice = 0;

    const intervalo = setInterval(() => {
        if (indice < estados.length) {
            pedido.estado = estados[indice];
            localStorage.setItem("pedido", JSON.stringify(pedido));

            document.getElementById("estado-actual").textContent = pedido.estado;
            actualizarBarra(indice, estados.length);
            indice++;
        } else {
            clearInterval(intervalo);
        }
    }, 5000); // cambia de estado cada 5 segundos
}

function actualizarBarra(paso, total) {
    const barra = document.getElementById("barra-progreso");
    if (barra) {
        const porcentaje = ((paso + 1) / total) * 100;
        barra.style.width = porcentaje + "%";
    }
}
