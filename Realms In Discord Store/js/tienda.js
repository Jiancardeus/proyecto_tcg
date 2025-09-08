import { productosTienda } from '../data/productos.js';

document.addEventListener('DOMContentLoaded', () => {
  const productGrid = document.getElementById('product-grid');
  const purchaseForm = document.getElementById('purchase-form');
  const itemNameInput = document.getElementById('item-name');
  const formMessages = document.getElementById('form-messages');
  const quantityInput = document.getElementById('quantity');
  const totalPriceElement = document.getElementById('total-price');
  const usernameInput = document.getElementById('username');

  let selectedProduct = null;

  function renderizarProductos() {
    productGrid.innerHTML = '';

    for (const producto of productosTienda) {
      const card = document.createElement('div');
      card.className = 'product-card';

      card.innerHTML = `
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <div class="price">${producto.precio} Fragmentos</div>
        <button class="accent-button comprar-btn">Añadir al Carrito</button>
      `;

      const comprarBtn = card.querySelector('.comprar-btn');
      comprarBtn.addEventListener('click', () => {
        itemNameInput.value = producto.nombre;
        selectedProduct = producto;
        calcularTotal(); // <-- actualizar al seleccionar producto
        purchaseForm.scrollIntoView({ behavior: 'smooth' });
      });

      productGrid.appendChild(card);
    }
  }

  // 🔹 Función que calcula y muestra el total
  function calcularTotal() {
    if (!selectedProduct) {
      totalPriceElement.textContent = 'Costo total: 0 Fragmentos';
      return;
    }
    const cantidad = parseInt(quantityInput.value, 10) || 1;
    const total = selectedProduct.precio * cantidad;
    totalPriceElement.textContent = `Costo total: ${total} Fragmentos`;
  }

  // 🔹 Recalcular al cambiar cantidad
  quantityInput.addEventListener('input', calcularTotal);
  quantityInput.addEventListener('change', calcularTotal);

  purchaseForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const itemName = itemNameInput.value;
    const quantity = parseInt(quantityInput.value, 10);
    const username = usernameInput.value.trim();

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

    const total = selectedProduct.precio * quantity;

    formMessages.textContent = `¡Compra de ${quantity} x ${itemName} realizada con éxito! Total: ${total} Fragmentos.`;
    formMessages.style.color = 'green';

    setTimeout(() => {
      purchaseForm.reset();
      formMessages.textContent = '';
      selectedProduct = null;
      totalPriceElement.textContent = 'Costo total: 0 Fragmentos'; // reiniciar
    }, 3000);
  });

  renderizarProductos();
  totalPriceElement.textContent = 'Costo total: 0 Fragmentos'; // valor inicial
});
