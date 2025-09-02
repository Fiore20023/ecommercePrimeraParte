// ------------------------------------------------
//             variables globales
// ------------------------------------------------

// ------------------------------------------------
//             funciones globales
// ------------------------------------------------


function renderProductosCarrito() {
    const container = document.getElementById('carrito-productos-container');
    if (!container) return;
    if (!window.productos || !productos.length) {
        container.innerHTML = '<h2>No hay productos en el carrito</h2>';
        return;
    }
    // Tarjetas estilo index
    container.innerHTML = '';
    productos.forEach(producto => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${producto.foto}" alt="${producto.nombre}">
            <div class="card-body">
                <h3 class="card-title">${producto.nombre}</h3>
                <p class="card-price">$${producto.precio}</p>
                <p class="card-description">${producto['descripcion-corta'] || producto.detalles}</p>
                <a href="#" class="card-buy-button">Comprar</a>
            </div>
        `;
        container.appendChild(card);
    });

    // Tabla de todos los productos
    const tablaBody = document.querySelector('#tabla-productos tbody');
    if (tablaBody) {
        tablaBody.innerHTML = productos.map(p => `
            <tr>
                <td>${p.nombre}</td>
                <td>$${p.precio}</td>
                <td>${p.stock}</td>
                <td>${p.marca}</td>
                <td>${p.categoria}</td>
                <td>${p['descripcion-corta'] || p.detalles}</td>
                <td>${p.envio ? 'Sí' : 'No'}</td>
                <td><img src="${p.foto}" alt="${p.nombre}" style="width:40px;height:40px;object-fit:cover;"></td>
            </tr>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', renderProductosCarrito);
