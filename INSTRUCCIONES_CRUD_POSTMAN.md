# 🚀 Instrucciones CRUD para Postman - ExpertSoft API

## **📋 Configuración Inicial**

### **1. Instalar dependencias:**
```bash
npm install
```

### **2. Iniciar el servidor:**
```bash
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start
```

### **3. Verificar que el servidor esté corriendo:**
- El servidor se iniciará en `http://localhost:3000`
- Verás mensajes como:
  ```
  🚀 Servidor corriendo en http://localhost:3000
  📊 API REST disponible en http://localhost:3000/api
  🧪 Página de prueba en http://localhost:3000/api-test
  📱 Aplicación principal en http://localhost:3000
  ✅ API REST inicializada correctamente
  ```

## **🛠️ Configuración en Postman**

### **1. Crear una nueva colección:**
- Abre Postman
- Crea una nueva colección llamada "ExpertSoft API CRUD"
- Configura la URL base: `http://localhost:3000`

### **2. Configurar variables de entorno (opcional):**
- Crea un entorno llamado "ExpertSoft Local"
- Variable: `base_url` = `http://localhost:3000`

### **3. Headers por defecto:**
```
Content-Type: application/json
```

## **📡 Operaciones CRUD Disponibles**

### **🔍 GET - Obtener Datos**

#### **1. Obtener todas las transacciones:**
```http
GET http://localhost:3000/api/transactions
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/transactions`
- **Headers**: No necesarios
- **Body**: No necesario

**Parámetros de consulta (opcionales):**
- `?status=Pendiente` - Filtrar por estado
- `?platform=Nequi` - Filtrar por plataforma
- `?limit=10` - Limitar número de resultados

**Ejemplo con filtros:**
```http
GET http://localhost:3000/api/transactions?status=Pendiente&platform=Nequi&limit=5
```

#### **2. Obtener transacción por ID:**
```http
GET http://localhost:3000/api/transactions/TXN001
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/transactions/TXN001`
- **Headers**: No necesarios
- **Body**: No necesario

#### **3. Obtener estadísticas:**
```http
GET http://localhost:3000/api/transactions/stats
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/transactions/stats`
- **Headers**: No necesarios
- **Body**: No necesario

#### **4. Obtener clientes:**
```http
GET http://localhost:3000/api/customers
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/customers`
- **Headers**: No necesarios
- **Body**: No necesario

#### **5. Obtener plataformas:**
```http
GET http://localhost:3000/api/platforms
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/platforms`
- **Headers**: No necesarios
- **Body**: No necesario

#### **6. Obtener facturas:**
```http
GET http://localhost:3000/api/invoices
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/invoices`
- **Headers**: No necesarios
- **Body**: No necesario

### **➕ POST - Crear Datos**

#### **1. Crear nueva transacción:**
```http
POST http://localhost:3000/api/transactions
Content-Type: application/json
```

**Configuración en Postman:**
- **Método**: POST
- **URL**: `http://localhost:3000/api/transactions`
- **Headers**: `Content-Type: application/json`
- **Body**: Seleccionar **raw** y **JSON**

**Ejemplo de Body:**
```json
{
  "full_name": "Juan Pérez",
  "email": "juan@email.com",
  "amount": 50000,
  "platform": "Nequi",
  "status": "Pendiente"
}
```

#### **2. Crear nuevo cliente:**
```http
POST http://localhost:3000/api/customers
Content-Type: application/json
```

**Configuración en Postman:**
- **Método**: POST
- **URL**: `http://localhost:3000/api/customers`
- **Headers**: `Content-Type: application/json`
- **Body**: Seleccionar **raw** y **JSON**

**Ejemplo de Body:**
```json
{
  "full_name": "María García",
  "email": "maria@email.com"
}
```

#### **3. Crear nueva factura:**
```http
POST http://localhost:3000/api/invoices
Content-Type: application/json
```

**Configuración en Postman:**
- **Método**: POST
- **URL**: `http://localhost:3000/api/invoices`
- **Headers**: `Content-Type: application/json`
- **Body**: Seleccionar **raw** y **JSON**

**Ejemplo de Body:**
```json
{
  "invoice_number": "FAC9999",
  "customer_id": 149186547,
  "total_amount": 100000,
  "status": "PENDING"
}
```

### **✏️ PUT - Actualizar Datos**

#### **Actualizar transacción:**
```http
PUT http://localhost:3000/api/transactions/TXN001
Content-Type: application/json
```

**Configuración en Postman:**
- **Método**: PUT
- **URL**: `http://localhost:3000/api/transactions/TXN001`
- **Headers**: `Content-Type: application/json`
- **Body**: Seleccionar **raw** y **JSON**

**Ejemplo de Body:**
```json
{
  "status": "Completada",
  "amount": 75000
}
```

### **🗑️ DELETE - Eliminar Datos**

#### **Eliminar transacción:**
```http
DELETE http://localhost:3000/api/transactions/TXN001
```

**Configuración en Postman:**
- **Método**: DELETE
- **URL**: `http://localhost:3000/api/transactions/TXN001`
- **Headers**: No necesarios
- **Body**: No necesario

## **📊 Ejemplos de Respuestas**

### **Respuesta exitosa (200/201):**
```json
{
  "success": true,
  "message": "Transacción creada exitosamente",
  "data": {
    "full_name": "Juan Pérez",
    "email": "juan@email.com",
    "amount": 50000,
    "platform": "Nequi",
    "status": "Pendiente",
    "external_code": "TXN006"
  },
  "id": 6,
  "timestamp": "2024-01-20T10:30:00.000Z"
}
```

### **Respuesta de error (400/404/500):**
```json
{
  "success": false,
  "message": "Datos requeridos: full_name, email",
  "timestamp": "2024-01-20T10:30:00.000Z"
}
```

## **🧪 Página de Prueba**

También puedes probar la API directamente en el navegador:
- **URL:** `http://localhost:3000/api-test`
- **Funcionalidad:** Interfaz web para probar todos los endpoints

## **📱 Aplicación Principal**

La aplicación web principal está disponible en:
- **URL:** `http://localhost:3000`
- **Funcionalidad:** Interfaz completa para gestionar transacciones

## **🔧 Solución de Problemas**

### **Si el servidor no inicia:**
1. Verifica que Node.js esté instalado: `node --version`
2. Verifica que npm esté instalado: `npm --version`
3. Reinstala las dependencias: `npm install`

### **Si Postman no conecta:**
1. Verifica que el servidor esté corriendo en `http://localhost:3000`
2. Verifica que no haya otro proceso usando el puerto 3000
3. Cambia el puerto en `server.js` si es necesario

### **Si hay errores de CORS:**
- El servidor ya tiene CORS habilitado
- Si persisten, verifica que estés usando `http://localhost:3000` y no `127.0.0.1:3000`

### **Errores comunes:**
- **400 Bad Request**: Verifica que el JSON en el Body sea válido
- **404 Not Found**: Verifica que la URL y el ID sean correctos
- **500 Internal Server Error**: Verifica que el servidor esté funcionando correctamente

## **📋 Checklist de Pruebas CRUD**

- [ ] **GET** `/api/transactions` - Obtener todas las transacciones
- [ ] **GET** `/api/transactions/TXN001` - Obtener transacción específica
- [ ] **GET** `/api/transactions/stats` - Obtener estadísticas
- [ ] **GET** `/api/customers` - Obtener clientes
- [ ] **GET** `/api/platforms` - Obtener plataformas
- [ ] **GET** `/api/invoices` - Obtener facturas
- [ ] **POST** `/api/transactions` - Crear nueva transacción
- [ ] **POST** `/api/customers` - Crear nuevo cliente
- [ ] **POST** `/api/invoices` - Crear nueva factura
- [ ] **PUT** `/api/transactions/TXN001` - Actualizar transacción
- [ ] **DELETE** `/api/transactions/TXN001` - Eliminar transacción
- [ ] **Filtros** funcionan correctamente (?status=Pendiente&platform=Nequi)

## **🎯 Próximos Pasos**

1. **Prueba todos los endpoints CRUD** en Postman
2. **Crea una colección** con todos los requests
3. **Exporta la colección** para compartir con tu equipo
4. **Configura variables de entorno** para diferentes entornos
5. **Prueba diferentes combinaciones** de datos

## **📚 Endpoints CRUD Disponibles**

```
GET    /api/transactions          - Obtener todas las transacciones
GET    /api/transactions/:id      - Obtener transacción por ID
POST   /api/transactions          - Crear nueva transacción
PUT    /api/transactions/:id      - Actualizar transacción
DELETE /api/transactions/:id      - Eliminar transacción
GET    /api/transactions/stats    - Obtener estadísticas
GET    /api/customers             - Obtener clientes
POST   /api/customers             - Crear nuevo cliente
GET    /api/platforms             - Obtener plataformas
GET    /api/invoices              - Obtener facturas
POST   /api/invoices              - Crear nueva factura
```

¡Tu API REST está lista para operaciones CRUD completas! 🚀✨
