# ExpertSoft - Sistema de Transacciones y API REST

Una aplicación web moderna para gestionar y visualizar transacciones financieras con una interfaz de usuario elegante, funcional y una API REST completa para subir archivos CSV.

## 🚀 Características

- **Interfaz moderna**: Diseño responsive con gradientes y efectos visuales
- **API REST completa**: Endpoints para operaciones CRUD y subida de archivos CSV
- **Datos simulados**: Base de datos simulada con JavaScript
- **Funcionalidades interactivas**: 
  - Cargar datos de transacciones
  - Refrescar datos
  - Agregar nuevas transacciones
  - Subir archivos CSV desde Postman
- **Estados visuales**: Indicadores de estado para transacciones (Pagado, Pendiente)
- **Formateo de datos**: Fechas y monedas formateadas correctamente
- **Responsive**: Funciona en dispositivos móviles y de escritorio

## 📁 Estructura del Proyecto

```
Prueba_desempe-o_SQL/
├── css/
│   └── index.css                    # Estilos de la aplicación
├── js/
│   ├── database.js                  # Simulación de base de datos
│   ├── api.js                      # API simulada para transacciones
│   └── app.js                      # Lógica principal de la aplicación
├── scripts/
│   └── db_script.sql               # Script de creación de base de datos MySQL
├── normalizado/
│   └── normalizado.csv             # Archivo de datos normalizados
├── uploads/                         # Directorio para archivos CSV subidos
├── server.js                        # Servidor principal con funcionalidad de archivos
├── server-simple.js                 # Servidor básico (sin archivos)
├── index.html                       # Página principal
├── INSTRUCCIONES_CRUD_POSTMAN.md   # Instrucciones CRUD para Postman
├── README_INSTRUCCIONES.md          # Guía de instrucciones
└── README.md                        # Este archivo
```

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con gradientes y animaciones
- **JavaScript (ES6+)**: Lógica completa de la aplicación
- **Node.js**: Servidor backend con Express
- **Express.js**: Framework web para la API REST
- **Multer**: Middleware para manejo de archivos
- **Font Awesome**: Iconos
- **Base de datos simulada**: JavaScript puro sin dependencias externas

## 🎯 Funcionalidades

### 1. Visualización de Transacciones
- Tabla con información completa de transacciones
- Columnas: Nombre, Identificación, Dirección, Email, ID Transacción, Fecha, Hora, Montos, Estado, etc.

### 2. Estados de Transacción
- **Pagado**: Verde con indicador visual
- **Pendiente**: Rojo con indicador visual
- **Desconocido**: Gris con indicador visual

### 3. Botones de Acción
- **Refrescar Datos**: Recarga los datos de la tabla
- **Agregar Transacción**: Añade una nueva transacción simulada

### 4. Formateo de Datos
- Fechas en formato español (dd/mm/yyyy)
- Monedas con formato de pesos colombianos
- Horas en formato 24h

### 5. API REST Completa
- **Operaciones CRUD**: GET, POST, PUT, DELETE para transacciones, clientes, facturas
- **Subida de archivos CSV**: Endpoint dedicado para archivos CSV
- **Validaciones**: Tipo de archivo, tamaño máximo (10MB)
- **Filtros**: Por estado, plataforma, límite de resultados

## 🚀 Cómo Usar

### **1. Configuración Inicial:**
```bash
# Instalar dependencias
npm install

# Iniciar servidor (modo desarrollo)
npm run dev

# Iniciar servidor (modo producción)
npm start
```

### **2. Acceso a la Aplicación:**
- **Servidor**: `http://localhost:3000`
- **API REST**: `http://localhost:3000/api`
- **Aplicación principal**: `http://localhost:3000`

### **3. Uso de la API:**
- **Documentación completa**: Ver archivos de instrucciones en la raíz del proyecto
- **Postman**: Configurar colección con URL base `http://localhost:3000`
- **Archivos CSV**: Subir usando endpoint `POST /api/upload-csv`

## 📡 Endpoints de la API

### **Operaciones CRUD:**
```
GET    /api/transactions          - Obtener transacciones
GET    /api/transactions/:id      - Obtener transacción específica
POST   /api/transactions          - Crear transacción
PUT    /api/transactions/:id      - Actualizar transacción
DELETE /api/transactions/:id      - Eliminar transacción
GET    /api/transactions/stats    - Estadísticas
GET    /api/customers             - Obtener clientes
POST   /api/customers             - Crear cliente
GET    /api/platforms             - Obtener plataformas
GET    /api/invoices              - Obtener facturas
POST   /api/invoices              - Crear factura
```

### **Operaciones de Archivos:**
```
POST /api/upload-csv  - Subir archivo CSV
GET  /api/files       - Listar archivos subidos
```

## 📚 Documentación para Postman

### **Archivos de Instrucciones:**
- **`INSTRUCCIONES_CRUD_POSTMAN.md`**: Operaciones CRUD básicas
- **`README_INSTRUCCIONES.md`**: Guía principal y navegación

### **Configuración en Postman:**
- **URL Base**: `http://localhost:3000`
- **Headers**: `Content-Type: application/json`
- **Para archivos CSV**: `Content-Type: multipart/form-data`

## 📊 Datos Simulados

La aplicación incluye datos de ejemplo con:
- 5 transacciones iniciales
- Diferentes estados (Pagado/Pendiente)
- Varias plataformas de pago (PayPal, Stripe, MercadoPago, PayU)
- Montos realistas en pesos colombianos

## 🔧 Arquitectura del Sistema

### **Frontend (JavaScript puro):**
- **Base de Datos Simulada** (`js/database.js`): Simula MySQL con JOINs
- **API Simulada** (`js/api.js`): Endpoints REST simulados
- **Aplicación Principal** (`js/app.js`): Lógica de la interfaz

### **Backend (Node.js + Express):**
- **Servidor Principal** (`server.js`): Con funcionalidad de archivos CSV
- **Servidor Simple** (`server-simple.js`): Sin funcionalidad de archivos
- **Middleware**: CORS, body-parser, multer para archivos

## 🎯 Funcionalidades Destacadas

### **Subida de Archivos CSV:**
- ✅ Validación de tipo de archivo (solo CSV)
- ✅ Límite de tamaño (10MB máximo)
- ✅ Almacenamiento automático en directorio `uploads/`
- ✅ Endpoint dedicado para listar archivos
- ✅ Respuestas JSON con información del archivo

### **API REST Completa:**
- ✅ Operaciones CRUD para todas las entidades
- ✅ Filtros y parámetros de consulta
- ✅ Manejo de errores y respuestas estandarizadas
- ✅ CORS habilitado para desarrollo
- ✅ Validaciones de datos

## 🚨 Solución de Problemas

### **Errores Comunes:**
- **Servidor no inicia**: Verificar Node.js y dependencias
- **Archivos no suben**: Verificar campo `csvFile` y tipo de archivo
- **CORS**: Usar `http://localhost:3000` (no `127.0.0.1`)
- **API no responde**: Verificar que el servidor esté corriendo

### **Comandos de Verificación:**
```bash
# Verificar servidor
curl http://localhost:3000/api/files

# Verificar archivos
ls -la uploads/

# Probar subida de archivo
curl -X POST -F "csvFile=@normalizado/normalizado.csv" http://localhost:3000/api/upload-csv
```

## 🎯 Próximos Pasos

1. **Configurar Postman** siguiendo las instrucciones
2. **Probar operaciones CRUD** paso a paso
3. **Subir archivos CSV** usando el endpoint dedicado
4. **Crear colección personalizada** en Postman
5. **Compartir** la documentación con tu equipo

---

¡Tu sistema ExpertSoft está listo para usar con funcionalidades completas de API REST y manejo de archivos CSV! 🚀✨

**Estado**: ✅ Configurado y probado
**Funcionalidades**: Frontend + API REST + Subida de archivos CSV
**Documentación**: ✅ Completa y organizada
