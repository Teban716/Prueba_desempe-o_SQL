# Instrucciones CRUD para Postman - ExpertSoft API

## **Configuración Inicial**

### **1. Instalar dependencias:**
```bash
npm install
```

### **2. Iniciar el servidor:**
```bash

npm run dev

npm start
```

### **3. Verificar que el servidor esté corriendo:**
- El servidor se iniciará en `http://localhost:3000`


## **Configuración en Postman**

### **1. Crear una nueva colección:**
- Abre Postman
- Crea una nueva colección
- Configura la URL base: `http://localhost:3000`


### **2. Headers por defecto:**
```
Content-Type: application/json
```

## **Operaciones CRUD Disponibles**

### **GET - Obtener Datos**

#### **1. Obtener todas las transacciones:**
```http
GET http://localhost:3000/api/transactions
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/transactions`

**Parámetros de consulta:**
- `?status=Pendiente` - Filtrar por estado
- `?platform=Nequi` - Filtrar por plataforma
- `?type=Transferencia` - Filtrar por tipo
- `?billing_period=2024-01` - Filtrar por período de facturación
- `?limit=10` - Limitar número de resultados

**Ejemplo con filtros:**
```http
GET http://localhost:3000/api/transactions?status=Pendiente&platform=Nequi&type=Transferencia&limit=5
```


#### **2. Obtener transacción por ID:**
```http
GET http://localhost:3000/api/transactions/1
```
**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/transactions/1`

```

#### **3. Obtener estadísticas:**
```http
GET http://localhost:3000/api/transactions/stats
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/transactions/stats`

**Respuesta esperada:**


#### **4. Obtener clientes:**
```http
GET http://localhost:3000/api/customers
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/customers`

#### **5. Obtener plataformas:**
```http
GET http://localhost:3000/api/platforms
```

**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/platforms`


#### **6. Obtener facturas:**
```http
GET http://localhost:3000/api/invoices
```
**Configuración en Postman:**
- **Método**: GET
- **URL**: `http://localhost:3000/api/invoices`


### **POST - Crear Datos**

#### **1. Crear nueva transacción:**
```http
POST http://localhost:3000/api/transactions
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
  "status": "Pendiente",
  "type": "Transferencia",
  "billing_period": "2024-01",
  "phone": "+57 300 123 4567",
  "address": "Calle 123 #45-67, Bogotá, Colombia",
  "amount_billed": 50000,
  "amount_paid": 0
}
```


### **PUT - Actualizar Datos**

#### **Actualizar transacción:**
```http
PUT http://localhost:3000/api/transactions/1
```

**Configuración en Postman:**
- **Método**: PUT
- **URL**: `http://localhost:3000/api/transactions/1`
- **Headers**: `Content-Type: application/json`
- **Body**: Seleccionar **raw** y **JSON**

**Ejemplo de Body:**
```json
{
  "status": "Completada",
  "amount": 75000,
  "type": "Pago",
  "billing_period": "2024-02",
  "phone": "+57 300 123 4567",
  "address": "Calle 123 #45-67, Bogotá, Colombia",
  "amount_billed": 75000,
  "amount_paid": 75000
}
```


### **DELETE - Eliminar Datos**

#### **Eliminar transacción:**
```http
DELETE http://localhost:3000/api/transactions/1
```

**Configuración en Postman:**
- **Método**: DELETE
- **URL**: `http://localhost:3000/api/transactions/1`


## **Carga de Archivos CSV**

### **POST - Subir archivo CSV:**
```http
POST http://localhost:3000/api/upload
Content-Type: multipart/form-data
```

**Configuración en Postman:**
- **Método**: POST
- **URL**: `http://localhost:3000/api/upload`
- **Body**: Seleccionar **form-data**

**Configuración del Body:**
1. En la pestaña **Body**, seleccionar **form-data**
2. Agregar una nueva fila:
   - **Key**: `file`
   - **Value**: Hacer clic en "Select Files" y elegir tu archivo CSV




## **Aplicación Principal**

La aplicación web principal está disponible en:
- **URL:** `http://localhost:3000`
- **Funcionalidad:** Interfaz completa para gestionar transacciones



## **Checklist de Pruebas CRUD**

- [ ] **GET** `/api/transactions` - Obtener todas las transacciones
- [ ] **GET** `/api/transactions/1` - Obtener transacción específica
- [ ] **GET** `/api/transactions/stats` - Obtener estadísticas
- [ ] **GET** `/api/customers` - Obtener clientes
- [ ] **GET** `/api/platforms` - Obtener plataformas
- [ ] **GET** `/api/invoices` - Obtener facturas
- [ ] **POST** `/api/transactions` - Crear nueva transacción
- [ ] **POST** `/api/customers` - Crear nuevo cliente
- [ ] **POST** `/api/invoices` - Crear nueva factura
- [ ] **PUT** `/api/transactions/1` - Actualizar transacción
- [ ] **DELETE** `/api/transactions/1` - Eliminar transacción
- [ ] **POST** `/api/upload` - Subir archivo CSV
- [ ] **GET** `/api/download/transactions` - Descargar CSV
- [ ] **Filtros** funcionan correctamente (?status=Pendiente&platform=Nequi&type=Transferencia)

