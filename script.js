/* ============================================
   CASINO UNIVERSITARIO - JAVASCRIPT BÁSICO
   ============================================ */

// ----- Variables globales -----
let modalReporte = null;
let modalInfo = null;

// ----- Inicialización cuando carga la página -----
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar modales de Bootstrap
    modalReporte = new bootstrap.Modal(document.getElementById('modalReporte'));
    modalInfo = new bootstrap.Modal(document.getElementById('modalInfo'));
});

// ----- Función: Mostrar modal de reporte -----
function mostrarModalReporte() {
    modalReporte.show();
}

// ----- Función: Mostrar info del producto -----
function mostrarInfo(nombreProducto) {
    // Poner el nombre del producto en el modal
    document.getElementById('infoProductoNombre').textContent = nombreProducto;
    modalInfo.show();
}

// ----- Función: Filtrar productos por categoría -----
function filtrarCategoria(categoria, boton) {
    // 1. Cambiar estilo del botón activo
    // Qitar clase activa de todos los botones
    let todosBotones = document.querySelectorAll('.categorias-tabs .btn');
    for (let i = 0; i < todosBotones.length; i++) {
        todosBotones[i].classList.remove('active-tab', 'btn-primary');
        todosBotones[i].classList.add('btn-outline-secondary');
    }

    // Poner clase activa al botón clickeado
    boton.classList.remove('btn-outline-secondary');
    boton.classList.add('active-tab', 'btn-primary');

    // 2. Mostrar u ocultar productos según la categoría
    let productos = document.querySelectorAll('.producto-card');
    let headers = document.querySelectorAll('.categoria-header');

    for (let i = 0; i < productos.length; i++) {
        let producto = productos[i];

        if (categoria === 'todas') {
            // Mostrar todos los productos
            producto.style.display = 'block';
        } else {
            // Mostrar solo los de la categoría seleccionada
            let categoriaProducto = producto.getAttribute('data-categoria');
            if (categoriaProducto === categoria) {
                producto.style.display = 'block';
            } else {
                producto.style.display = 'none';
            }
        }
    }

    // Mostrar u ocultar los headers de categoría
    for (let i = 0; i < headers.length; i++) {
        if (categoria === 'todas') {
            headers[i].style.display = 'flex';
        } else {
            // Ocultar todos los headers primero
            headers[i].style.display = 'none';
        }
    }

    // Si es una categoría específica, mostrar solo su header
    if (categoria === 'bebidas-calientes') {
        headers[0].style.display = 'flex';
    } else if (categoria === 'comidas') {
        headers[1].style.display = 'flex';
    }
}

// ----- Función: Enviar reporte (validación simple) -----
function enviarReporte(event) {
    // Evitar que el formulario recargue la página
    event.preventDefault();

    // Obtener valores de los campos
    let producto = document.getElementById('producto').value.trim();
    let precioSitio = document.getElementById('precioSitio').value;
    let precioReal = document.getElementById('precioReal').value;

    // Validación: verificar que los campos obligatorios no estén vacíos
    if (producto === '' || precioSitio === '' || precioReal === '') {
        alert('Por favor completa todos los campos obligatorios.');
        return false;
    }

    // Validación: los precios deben ser números positivos
    if (parseFloat(precioSitio) <= 0 || parseFloat(precioReal) <= 0) {
        alert('Los precios deben ser mayores a 0.');
        return false;
    }

    // Si todo está bien, mostrar mensaje de éxito
    alert('¡Reporte enviado correctamente!\n\nProducto: ' + producto + '\nPrecio en sitio: $' + precioSitio + '\nPrecio real: $' + precioReal);

    // Cerrar el modal
    modalReporte.hide();

    // Limpiar el formulario
    document.getElementById('formReporte').reset();

    return false;
}
