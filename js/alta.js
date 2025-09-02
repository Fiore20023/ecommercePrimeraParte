// ------------------------------------------------
//             variables globales
// ------------------------------------------------

// ------------------------------------------------
//             funciones globales
// ------------------------------------------------
/*function agregar(e) {
    e.preventDefault()

    console.log('agregar producto')

    var refNombre = document.getElementById('nombre')
    var refPrecio = document.getElementById('precio')
    var refStock = document.getElementById('stock')
    var refMarca = document.getElementById('marca')
    var refCategoria = document.getElementById('categoria')
    var refDetalles = document.getElementById('detalles')
    var refFoto = document.getElementById('foto')
    var refEnvio = document.getElementById('envio')

    var nombre = refNombre.value
    var precio = refPrecio.value
    var stock = refStock.value
    var marca = refMarca.value
    var categoria = refCategoria.value
    var detalles = refDetalles.value
    var foto = refFoto.value
    var envio = refEnvio.checked

    var producto = {
        nombre: nombre,
        precio: +precio,
        stock: parseInt(stock),
        marca: marca,
        categoria: categoria,
        detalles: detalles,
        foto: foto,
        envio: envio
    }

    console.log(producto)
    productos.push(producto)

    representarTablaProductos()

    refNombre.value = ''
    refPrecio.value = ''
    refStock.value = ''
    refMarca.value = ''
    refCategoria.value = ''
    refDetalles.value = ''
    refFoto.value = ''
    refEnvio.checked = false
}


function representarTablaProductos() {
    var filasTabla = ''

    //encabezado de la tabla
    filasTabla +=
            '<tr>'+
                '<th>nombre</th>' +
                '<th>precio</th>' +
                '<th>stock</th>' +
                '<th>marca</th>' +
                '<th>categoría</th>' +
                '<th>detalles</th>' +
                '<th>foto</th>' +
                '<th>envío</th>' +
            '</tr>'

    //datos de la tabla
    for(var i=0; i<productos.length; i++) {
        var producto = productos[i]
        filasTabla +=
                '<tr>' +
                    '<td>' + producto.nombre + '</td>' +
                    '<td class="centrar">' + producto.precio + '</td>' +
                    '<td class="centrar">' + producto.stock + '</td>' +
                    '<td>' + producto.marca + '</td>' +
                    '<td>' + producto.categoria + '</td>' +
                    '<td>' + producto.detalles + '</td>' +
                    '<td><img width="75" src="' + producto.foto + '" alt="foto de ' + producto.nombre + ' ' + producto.marca + '"></td>' +
                    '<td class="centrar">' + (producto.envio? 'Si':'No') + '</td>' +
                '</tr>'
    }

    document.querySelector('table').innerHTML = filasTabla
}

function start() {
    console.warn( document.querySelector('title').innerText )

    representarTablaProductos()
}
*/

//nuevo

nuevo

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-alta-producto');
    const tablaBody = document.querySelector('#tabla-productos tbody');

    // Función para renderizar la tabla de productos
    function renderizarTabla() {
        tablaBody.innerHTML = ''; // Limpiar la tabla antes de renderizar
        productos.forEach(p => {
            const fila = document.createElement('tr');
            fila.innerHTML = `
                <td>${p.nombre}</td>
                <td>${p.precio}</td>
                <td>${p.stock}</td>
                <td>${p.marca}</td>
                <td>${p.categoria}</td>
                <td>${p['descripcion-corta']}</td>
                <td>${p['descripcion-larga']}</td>
                <td>${p.envio ? 'Sí' : 'No'}</td>
                <td><img src="${p.foto}" alt="${p.nombre}" width="50"></td>
            `;
            tablaBody.appendChild(fila);
        });
    }

    // Renderizar la tabla al cargar la página
    renderizarTabla();

    // Manejar el envío del formulario
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nuevoProducto = {
            nombre: form.nombre.value,
            precio: Number(form.precio.value),
            stock: Number(form.stock.value),
            marca: form.marca.value,
            categoria: form.categoria.value,
            'descripcion-corta': form['descripcion-corta'].value,
            'descripcion-larga': form['descripcion-larga'].value,
            envio: form.envio.checked,
            foto: form.foto.value
        };

        productos.push(nuevoProducto);
        renderizarTabla(); // Actualizar la tabla
        form.reset(); // Limpiar el formulario
    });
});