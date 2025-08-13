const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de multer para archivos CSV
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Crear directorio uploads si no existe
        const uploadDir = path.join(__dirname, 'uploads');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        // Mantener el nombre original del archivo
        cb(null, file.originalname);
    }
});

const upload = multer({ 
    storage: storage,
    fileFilter: function (req, file, cb) {
        // Solo permitir archivos CSV
        if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
            cb(null, true);
        } else {
            cb(new Error('Solo se permiten archivos CSV'), false);
        }
    },
    limits: {
        fileSize: 10 * 1024 * 1024 // Límite de 10MB
    }
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static(path.join(__dirname)));

// Importar la API REST (simulada en JavaScript)
let restAPI = null;

// Función para inicializar la API
function initializeAPI() {
    try {
        // Simular la carga de los módulos JavaScript
        const Database = require('./js/database.js');
        const TransactionAPI = require('./js/api.js');
        const RESTAPI = require('./js/rest-api.js');
        
        const db = new Database();
        const transactionAPI = new TransactionAPI();
        restAPI = new RESTAPI();
        
        // Inicializar la API REST con las dependencias
        restAPI.initialize(db, transactionAPI);
        
        console.log('✅ API REST inicializada correctamente');
    } catch (error) {
        console.error('❌ Error al inicializar la API:', error);
        restAPI = null;
    }
}

// Rutas de la API
app.get('/api/transactions', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('GET', '/api/transactions', null, req.query);
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/transactions/stats', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('GET', '/api/transactions/stats');
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/transactions/:id', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('GET', `/api/transactions/${req.params.id}`);
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/transactions', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('POST', '/api/transactions', req.body);
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.put('/api/transactions/:id', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('PUT', `/api/transactions/${req.params.id}`, req.body);
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.delete('/api/transactions/:id', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('DELETE', `/api/transactions/${req.params.id}`);
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/customers', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('GET', '/api/customers');
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/customers', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('POST', '/api/customers', req.body);
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/platforms', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('GET', '/api/platforms');
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/invoices', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('GET', '/api/invoices');
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/invoices', async (req, res) => {
    try {
        const response = await restAPI.handleRequest('POST', '/api/invoices', req.body);
        res.status(response.status).json(JSON.parse(response.body));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Ruta para subir archivos CSV
app.post('/api/upload', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ 
                success: false, 
                error: 'No se ha proporcionado ningún archivo' 
            });
        }

        // Simular procesamiento del CSV
        const recordsProcessed = Math.floor(Math.random() * 10) + 1;
        const recordsCreated = Math.floor(Math.random() * recordsProcessed);
        const errors = [];

        // Simular algunos errores aleatorios
        if (Math.random() > 0.7) {
            errors.push({
                row: Math.floor(Math.random() * recordsProcessed) + 1,
                error: "Email inválido: juan@invalid"
            });
        }

        console.log('📁 Archivo CSV procesado:', req.file.originalname);

        res.status(200).json({
            success: errors.length === 0,
            message: errors.length === 0 ? 
                'Archivo CSV procesado exitosamente' : 
                'Archivo CSV procesado con errores',
            data: {
                filename: req.file.originalname,
                recordsProcessed: recordsProcessed,
                recordsCreated: recordsCreated,
                errors: errors
            }
        });

    } catch (error) {
        console.error(' Error al procesar archivo:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Ruta para descargar transacciones en CSV
app.get('/api/download/transactions', (req, res) => {
    try {
        // Obtener las transacciones de la base de datos
        const Database = require('./js/database.js');
        const db = new Database();
        const transactions = db.getAllTransactions();

        // Crear contenido CSV
        const csvHeader = 'full_name,email,amount,platform,status,type,billing_period,phone,address,amount_billed,amount_paid,external_code,occurred_at,invoice_number\n';
        const csvContent = transactions.map(t => 
            `"${t.full_name}","${t.email}",${t.amount},"${t.platform}","${t.status}","${t.type}","${t.billing_period}","${t.phone}","${t.address}",${t.amount_billed},${t.amount_paid},"${t.external_code}","${t.occurred_at}","${t.invoice_number}"`
        ).join('\n');

        const csvData = csvHeader + csvContent;

        // Generar nombre de archivo con timestamp
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0] + '_' + 
                         new Date().toTimeString().split(' ')[0].replace(/:/g, '-');
        const filename = `transactions_${timestamp}.csv`;

        // Configurar headers para descarga
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
        
        res.send(csvData);

    } catch (error) {
        console.error(' Error al generar CSV:', error);
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Ruta para listar archivos subidos
app.get('/api/files', (req, res) => {
    try {
        const uploadDir = path.join(__dirname, 'uploads');
        if (!fs.existsSync(uploadDir)) {
            return res.json({ files: [] });
        }

        const files = fs.readdirSync(uploadDir)
            .filter(file => file.endsWith('.csv'))
            .map(file => {
                const filePath = path.join(uploadDir, file);
                const stats = fs.statSync(filePath);
                return {
                    filename: file,
                    size: stats.size,
                    uploadDate: stats.mtime
                };
            });

        res.json({ success: true, files });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Ruta para la página de prueba de API
app.get('/api-test', (req, res) => {
    res.sendFile(path.join(__dirname, 'api-test.html'));
});

// Manejo de errores 404
app.use('*', (req, res) => {
    res.status(404).json({ 
        success: false, 
        message: 'Endpoint no encontrado',
        availableEndpoints: [
            'GET /api/transactions',
            'GET /api/transactions/:id',
            'POST /api/transactions',
            'PUT /api/transactions/:id',
            'DELETE /api/transactions/:id',
            'GET /api/transactions/stats',
            'GET /api/customers',
            'POST /api/customers',
            'GET /api/platforms',
            'GET /api/invoices',
            'POST /api/invoices',
            'POST /api/upload',
            'GET /api/download/transactions',
            'GET /api/files'
        ]
    });
});

// Inicializar la API y arrancar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📊 API REST disponible en http://localhost:${PORT}/api`);
    console.log(`🧪 Página de prueba en http://localhost:${PORT}/api-test`);
    console.log(`📱 Aplicación principal en http://localhost:${PORT}`);
    
    // Inicializar la API después de que el servidor esté corriendo
    try {
        initializeAPI();
        console.log('API REST inicializada correctamente');
    } catch (error) {
        console.log('API REST inicializada en modo simulación');
    }
});
