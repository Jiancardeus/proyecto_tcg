import { productosTienda } from '../data/productos.js';

document.addEventListener('DOMContentLoaded', () => {
  const productGrid = document.getElementById('product-grid');
  const purchaseForm = document.getElementById('purchase-form');
  const itemNameInput = document.getElementById('item-name');
  const formMessages = document.getElementById('form-messages');
  const quantityInput = document.getElementById('quantity');
  const totalPriceElement = document.getElementById('total-price');
  const usernameInput = document.getElementById('username');
  const fragmentosDisplay = document.getElementById('fragmentos-display');
   const usuarioActivo = localStorage.getItem('usuarioActivo');
  if (usuarioActivo) {
    usernameInput.value = usuarioActivo;
    updateFragmentosDisplay(usuarioActivo);
  } else {
    updateFragmentosDisplay('');
  }


  let selectedProduct = null;

  function renderizarProductos() {
    productGrid.innerHTML = '';

    for (const producto of productosTienda) {
      const card = document.createElement('div');
      card.className = 'product-card';

      let extraInfo = '';
      if (producto.categoria === "Fragmentos") {
        extraInfo =  `
        <div style="color:#FFD700; font-weight: bold; margin-top: 6px;">
          Precio: $${producto.precioCLP} CLP
        </div>
        <div style="color:#00FF00; font-weight: bold; margin-top: 2px;">
          Recbies: ${producto.amount} Fragmentos
        </div>
        `;
      }

      card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <div class="price">${producto.precio} Fragmentos</div>
        ${extraInfo}
        <button class="accent-button comprar-btn">Añadir al Carrito</button>
      `;

      const comprarBtn = card.querySelector('.comprar-btn');
      comprarBtn.addEventListener('click', () => {
        itemNameInput.value = producto.nombre;
        selectedProduct = producto;
        calcularTotal(); //actualizar al seleccionar producto
        purchaseForm.scrollIntoView({ behavior: 'smooth' });
      });

      productGrid.appendChild(card);
    }
  }

  // Funcion que calcula y muestra el total
  function calcularTotal() {
    if (!selectedProduct) {
      totalPriceElement.textContent = 'Costo total: 0 Fragmentos';
      return;
    }
    const cantidad = parseInt(quantityInput.value, 10) || 1;
    if (selectedProduct.categoria === "Fragmentos") {
      const totalCLP = selectedProduct.precioCLP * cantidad;
      const totalFragmentos = selectedProduct.amount * cantidad;
      totalPriceElement.textContent = `Costo total: $${totalCLP} CLP - Recibes: ${totalFragmentos} Fragmentos`;
       } else {
        const total = selectedProduct.precio * cantidad;
        totalPriceElement.textContent = `Costo total: ${total} Fragmentos`;
  }
}
   // Esta función actualiza el contador de fragmentos
  function updateFragmentosDisplay(username) {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(user => user.username === username);
    const fragmentosCount = document.getElementById('fragmentos-count');
    fragmentosDisplay.textContent = `Fragmentos: ${foundUser ? foundUser.fragments : 0}`;
  }
  // Recalcular al cambiar cantidad
    quantityInput.addEventListener('input', calcularTotal);
    quantityInput.addEventListener('change', calcularTotal);

   // Actualiza el contador cuando el usuario cambia
    usernameInput.addEventListener('input', () => {
    updateFragmentosDisplay(usernameInput.value.trim());
  });

  purchaseForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const itemName = itemNameInput.value;
    const quantity = parseInt(quantityInput.value, 10);
    const username = usernameInput.value.trim();

    // Validaciones
    if (!itemName) {
      formMessages.textContent = 'Error: Primero selecciona un producto de la lista.';
      formMessages.style.color = 'red';
      return;
    }

    if (quantity <= 0) {
      formMessages.textContent = 'Error: La cantidad debe ser mayor a 0.';
      formMessages.style.color = 'red';
      return;
    }

    if (!username) {
      formMessages.textContent = 'Error: Debes confirmar tu nombre de usuario.';
      formMessages.style.color = 'red';
      return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(user => user.username === username);

    if (!foundUser) {
      formMessages.textContent = 'Error: El usuario es incorrecto. No es tu cuenta?';
      formMessages.style.color = 'red';
      updateFragmentosDisplay(username); 
      return;
    }
      // Si el producto es fragmentos, permite la compra siempre
      if (selectedProduct.categoria === "Fragmentos") {
        // Agrega los fragmentos al usuario
        const fragmentosAAgregar = selectedProduct.amount || selectedProduct.precio;
        foundUser.fragments = (foundUser.fragments || 0) + fragmentosAAgregar * quantity;
        localStorage.setItem("users", JSON.stringify(users));
        formMessages.textContent = `¡Compra exitosa! ${username} ahora tiene ${foundUser.fragments} Fragmentos.`;
        formMessages.style.color = 'green';
        updateFragmentosDisplay(username);
    } else {
      // Para sobres, verifica que tenga suficientes fragmentos
      const total = selectedProduct.precio * quantity;
      if ((foundUser.fragments || 0) < total) {
        formMessages.textContent = `No tienes suficientes fragmentos para comprar este producto.`;
        formMessages.style.color = 'red';
        updateFragmentosDisplay
        return;
      }
        foundUser.fragments -= total;
        localStorage.setItem("users", JSON.stringify(users));
        formMessages.textContent = `¡Compra de ${quantity} x ${itemName} realizada con éxito por ${username}! Total: ${total} Fragmentos. Te quedan ${foundUser.fragments} fragmentos.`;
        formMessages.style.color = 'green';
        updateFragmentosDisplay(username);
    }

    setTimeout(() => {
      purchaseForm.reset();
      selectedProduct = null;
      totalPriceElement.textContent = 'Costo total: 0 Fragmentos'; 
      updateFragmentosDisplay(username);  
    }, 6000);
  });

  renderizarProductos();
  totalPriceElement.textContent = 'Costo total: 0 Fragmentos'; // valor inicial
});