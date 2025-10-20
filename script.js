const menu = [
  { nombre: "Tacos", precio: 2.5, descripcion: "Tortillas rellenas de carne, cebolla y cilantro." },
  { nombre: "Burritos", precio: 3.5, descripcion: "Rollo de tortilla con arroz, frijoles y carne." },
  { nombre: "Ensalada", precio: 4.0, descripcion: "Mezcla fresca de vegetales con aderezo." },
  { nombre: "Sopa", precio: 3.0, descripcion: "Caldo caliente con verduras y carne." },
  { nombre: "Parrillada Familiar", precio: 30.0, descripcion: "Variedad de carnes a la parrilla para compartir." },
  { nombre: "Plato con Pollo", precio: 5.0, descripcion: "Pollo asado acompañado de arroz y ensalada." },
  { nombre: "Tortas Mexicanas", precio: 4.5, descripcion: "Pan relleno con carne, aguacate y jalapeños." },
  { nombre: "Pupusas", precio: 3.0, descripcion: "Delicia salvadoreña rellena de queso, frijol o chicharrón." },
  { nombre: "Refresco", precio: 1.5, descripcion: "Bebida gaseosa fría de varios sabores." },
  { nombre: "Cerveza", precio: 2.0, descripcion: "Cerveza nacional o importada bien fría." },
  { nombre: "Agua", precio: 1.0, descripcion: "Agua purificada embotellada." },
  { nombre: "Jugo Natural", precio: 2.5, descripcion: "Jugo fresco de frutas naturales." },
  { nombre: "Limonada", precio: 2.0, descripcion: "Refrescante mezcla de limón y azúcar." },
  { nombre: "Café", precio: 1.75, descripcion: "Café caliente recién preparado." }
];

function mostrarMenu() {
  const platillosDiv = document.getElementById("menuPlatillos");
  const bebidasDiv = document.getElementById("menuBebidas");

  menu.forEach((item, index) => {
    const itemDiv = document.createElement("div");
    itemDiv.classList.add("menu-item");
    itemDiv.innerHTML = `
      <strong>${item.nombre}</strong> - $${item.precio.toFixed(2)}<br>
      <small class="descripcion">${item.descripcion}</small><br>
      <label for="cantidad${index}">Cantidad:</label>
      <input type="number" id="cantidad${index}" min="0" value="0">
    `;
    if (index < 8) {
      platillosDiv.appendChild(itemDiv);
    } else {
      bebidasDiv.appendChild(itemDiv);
    }
  });
}

function hacerPedido() {
  let total = 0;
  let resumen = "";

  menu.forEach((item, index) => {
    const cantidad = parseInt(document.getElementById(`cantidad${index}`).value) || 0;
    if (cantidad > 0) {
      const subtotal = item.precio * cantidad;
      resumen += `${item.nombre} x${cantidad} - $${subtotal.toFixed(2)}<br>`;
      total += subtotal;
    }
  });

  const modal = document.getElementById("modal");
  const modalMensaje = document.getElementById("modalMensaje");

  if (total > 0) {
    modalMensaje.innerHTML = `
      <h3>Resumen del Pedido:</h3>
      ${resumen}
      <strong>Total: $${total.toFixed(2)}</strong><br>
      ¡Gracias por su compra!
    `;
  } else {
    modalMensaje.innerHTML = "No ha seleccionado ningún platillo o bebida.";
  }

  modal.style.display = "block";
}

document.getElementById("hacerPedido").addEventListener("click", hacerPedido);
document.getElementById("closeModal").onclick = () => {
  document.getElementById("modal").style.display = "none";
};
window.onclick = (event) => {
  const modal = document.getElementById("modal");
  if (event.target === modal) {
    modal.style.display = "none";
  }
};

mostrarMenu();

document.addEventListener("DOMContentLoaded", () => {
  const registroForm = document.getElementById("registroForm");
  const loginForm = document.getElementById("loginForm");

  if (registroForm) {
    registroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre").value;
      const correo = document.getElementById("correo").value;
      const clave = document.getElementById("clave").value;

      const usuario = { nombre, correo, clave };
      localStorage.setItem(correo, JSON.stringify(usuario));
      alert("Registro exitoso. Ahora podés iniciar sesión.");
      window.location.href = "login.html";
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const correo = document.getElementById("correo").value;
      const clave = document.getElementById("clave").value;

      const usuario = JSON.parse(localStorage.getItem(correo));
      if (usuario && usuario.clave === clave) {
        localStorage.setItem("usuarioActivo", JSON.stringify(usuario));
        alert("Bienvenido " + usuario.nombre);
        window.location.href = "index.html";
      } else {
        alert("Correo o contraseña incorrectos.");
      }
    });
  }
});

function mostrarCarrito() {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  const contenedor = document.getElementById("carritoContenido");
  contenedor.innerHTML = "";

  let total = 0;
  carrito.forEach((item, index) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    contenedor.innerHTML += `
      <div>
        ${item.nombre} x${item.cantidad} - $${subtotal.toFixed(2)}
        <button onclick="eliminarItem(${index})">Eliminar</button>
      </div>
    `;
  });

  contenedor.innerHTML += `<h3>Total: $${total.toFixed(2)}</h3>`;
}

function eliminarItem(index) {
  const carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  carrito.splice(index, 1);
  localStorage.setItem("carrito", JSON.stringify(carrito));
  mostrarCarrito();
}

function confirmarCompra() {
  alert("😊 Muchas gracias por su compra");
  localStorage.removeItem("carrito");
  window.location.href = "index.html";
}

mostrarCarrito();