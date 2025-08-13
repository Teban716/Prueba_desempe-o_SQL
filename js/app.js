// Función para cargar los datos desde la API del servidor
async function cargarDatos() {
    try {
        const response = await fetch('/api/transactions');
        const result = await response.json();
        
        if (result.success) {
            mostrarDatosEnTabla(result.data);
            console.log(`Datos cargados: ${result.count} transacciones`);
        } else {
            console.error('Error al cargar datos:', result.error);
            mostrarError('Error al cargar los datos desde la API');
        }
    } catch (error) {
        console.error('Error de conexión:', error);
        mostrarError('Error de conexión con la API');
    }
}

// Función para mostrar los datos en la tabla
function mostrarDatosEnTabla(datos) {
    const tabla = document.getElementById('tabla-transacciones');
    const tbody = tabla.querySelector('tbody');
    
    // Limpiar tabla existente
    tbody.innerHTML = '';
    
    if (datos.length === 0) {
        const fila = document.createElement('tr');
        fila.innerHTML = '<td colspan="16" style="text-align: center; padding: 20px;">No hay datos disponibles</td>';
        tbody.appendChild(fila);
        return;
    }
    
    // Agregar filas con datos
    datos.forEach(transaccion => {
        const fila = document.createElement('tr');
        fila.innerHTML = `
            <td>${transaccion.full_name || ''}</td>
            <td>${transaccion.id || ''}</td>
            <td>${transaccion.address || ''}</td>
            <td>${transaccion.phone || ''}</td>
            <td>${transaccion.email || ''}</td>
            <td>${transaccion.external_code || ''}</td>
            <td>${formatearFecha(transaccion.occurred_at) || ''}</td>
            <td>${transaccion.hora || ''}</td>
            <td>$${formatearMoneda(transaccion.amount) || '0.00'}</td>
            <td>
                <span class="estado ${obtenerClaseEstado(transaccion.status)}">
                    ${transaccion.status || 'Desconocido'}
                </span>
            </td>
            <td>${transaccion.type || ''}</td>
            <td>${transaccion.platform || ''}</td>
            <td>${transaccion.invoice_number || ''}</td>
            <td>${transaccion.billing_period || ''}</td>
            <td>$${formatearMoneda(transaccion.amount_billed) || '0.00'}</td>
            <td>$${formatearMoneda(transaccion.amount_paid) || '0.00'}</td>
        `;
        tbody.appendChild(fila);
    });
}

// Función para formatear fechas
function formatearFecha(fecha) {
    if (!fecha) return '';
    const fechaObj = new Date(fecha);
    return fechaObj.toLocaleDateString('es-ES');
}

// Función para formatear moneda
function formatearMoneda(monto) {
    if (!monto) return '0.00';
    return parseFloat(monto).toFixed(2);
}

// Función para obtener la clase CSS del estado
function obtenerClaseEstado(estado) {
    switch (estado) {
        case 'Completada':
        case 'Pagado':
            return 'estado-pagado';
        case 'Pendiente':
            return 'estado-pendiente';
        case 'Fallida':
            return 'estado-fallida';
        default:
            return 'estado-desconocido';
    }
}

// Función para mostrar errores
function mostrarError(mensaje) {
    const tabla = document.getElementById('tabla-transacciones');
    const tbody = tabla.querySelector('tbody');
    
    tbody.innerHTML = `
        <tr>
            <td colspan="16" style="text-align: center; padding: 20px; color: red;">
                <i class="fas fa-exclamation-triangle"></i> ${mensaje}
            </td>
        </tr>
    `;
}



// Función para crear una nueva transacción desde el formulario
async function crearTransaccion(datos) {
    try {
        const response = await fetch('/api/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });
        
        const result = await response.json();
        
        if (result.success) {
            console.log('Transacción creada:', result.data);
            // Recargar los datos
            await cargarDatos();
            return result;
        } else {
            console.error('Error al crear transacción:', result.message);
            return result;
        }
    } catch (error) {
        console.error('Error de conexión:', error);
        return { success: false, error: error.message };
    }
}

// Función para actualizar una transacción
async function actualizarTransaccion(id, datos) {
    try {
        const response = await fetch(`/api/transactions/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(datos)
        });
        
        const result = await response.json();
        
        if (result.success) {
            console.log('Transacción actualizada:', result.data);
            // Recargar los datos
            await cargarDatos();
            return result;
        } else {
            console.error('Error al actualizar transacción:', result.message);
            return result;
        }
    } catch (error) {
        console.error('Error de conexión:', error);
        return { success: false, error: error.message };
    }
}

// Función para eliminar una transacción
async function eliminarTransaccion(id) {
    try {
        const response = await fetch(`/api/transactions/${id}`, {
            method: 'DELETE'
        });
        
        const result = await response.json();
        
        if (result.success) {
            console.log('Transacción eliminada');
            // Recargar los datos
            await cargarDatos();
            return result;
        } else {
            console.error('Error al eliminar transacción:', result.message);
            return result;
        }
    } catch (error) {
        console.error('Error de conexión:', error);
        return { success: false, error: error.message };
    }
}



// Función para filtrar transacciones
async function filtrarTransacciones(filtros) {
    try {
        const params = new URLSearchParams(filtros);
        const response = await fetch(`/api/transactions?${params}`);
        const result = await response.json();
        
        if (result.success) {
            mostrarDatosEnTabla(result.data);
            console.log(`Filtro aplicado: ${result.count} transacciones`);
        } else {
            console.error('Error al filtrar:', result.message);
        }
    } catch (error) {
        console.error('Error de conexión:', error);
        mostrarError('Error al aplicar filtros');
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    console.log('Aplicación iniciada');
    
    // Cargar datos iniciales
    cargarDatos();
});



// Exportar funciones para uso global
window.cargarDatos = cargarDatos;
window.filtrarTransacciones = filtrarTransacciones;
