const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Servir archivos estáticos
app.use(express.static(path.join(__dirname)));

// Datos simplificados y optimizados
const mockData = {
    customers: [
        { customer_id: 1, full_name: "Juan Pérez", email: "juan@email.com" },
        { customer_id: 2, full_name: "María García", email: "maria@email.com" },
        { customer_id: 3, full_name: "Carlos López", email: "carlos@email.com" }
    ],
    platforms: [
        { platform_id: 1, platform_name: "Nequi" },
        { platform_id: 2, platform_name: "Daviplata" }
    ],
    invoices: [
        { invoice_id: 1, invoice_number: "FAC001", customer_id: 1, total_amount: 50000, status: "PENDING" },
        { invoice_id: 2, invoice_number: "FAC002", customer_id: 2, total_amount: 75000, status: "PAID" },
        { invoice_id: 3, invoice_number: "FAC003", customer_id: 3, total_amount: 100000, status: "FAILED" }
    ],
    transactions: [
        { transaction_id: 1, invoice_id: 1, platform_id: 1, amount: 50000, transaction_date: "2024-01-15T10:00:00", external_ref: "TXN001" },
        { transaction_id: 2, invoice_id: 2, platform_id: 2, amount: 75000, transaction_date: "2024-01-16T12:00:00", external_ref: "TXN002" },
        { transaction_id: 3, invoice_id: 3, platform_id: 1, amount: 100000, transaction_date: "2024-01-17T14:00:00", external_ref: "TXN003" }
    ]
};

// Función para obtener transacciones con JOINs simplificada
function getTransactionsWithJoins() {
    return mockData.transactions.map(transaction => {
        const invoice = mockData.invoices.find(inv => inv.invoice_id === transaction.invoice_id);
        const customer = mockData.customers.find(cust => cust.customer_id === invoice.customer_id);
        const platform = mockData.platforms.find(plat => plat.platform_id === transaction.platform_id);
        
        if (invoice && customer && platform) {
            return {
                full_name: customer.full_name,
                id: customer.customer_id,
                address: `Dirección ${customer.customer_id}`,
                phone: `300${customer.customer_id}`,
                email: customer.email,
                external_code: transaction.external_ref,
                occurred_at: transaction.transaction_date,
                hora: formatTime(transaction.transaction_date),
                amount: transaction.amount,
                status: translateStatus(invoice.status),
                type: "Pago de Factura",
                platform: platform.platform_name,
                invoice_number: invoice.invoice_number,
                billing_period: formatPeriod(transaction.transaction_date),
                amount_billed: invoice.total_amount,
                amount_paid: transaction.amount
            };
        }
        return null;
    }).filter(t => t !== null);
}

// Funciones auxiliares simplificadas
function formatTime(dateString) {
    const date = new Date(dateString);
    return date.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

function translateStatus(status) {
    const statusMap = {
        'PAID': 'Completada',
        'PENDING': 'Pendiente',
        'FAILED': 'Fallida',
        'UNKNOWN': 'Desconocido'
    };
    return statusMap[status] || 'Desconocido';
}

function formatPeriod(dateString) {
    const date = new Date(dateString);
    return date.toISOString().slice(0, 7);
}

// Rutas de la API optimizadas
app.get('/api/transactions', (req, res) => {
    try {
        let data = getTransactionsWithJoins();
        
        // Aplicar filtros
        if (req.query.status) {
            data = data.filter(t => t.status === req.query.status);
        }
        
        if (req.query.platform) {
            data = data.filter(t => t.platform === req.query.platform);
        }
        
        if (req.query.limit) {
            data = data.slice(0, parseInt(req.query.limit));
        }

        res.json({
            success: true,
            message: 'Transacciones obtenidas exitosamente',
            data: data,
            count: data.length,
            total: getTransactionsWithJoins().length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/transactions/:id', (req, res) => {
    try {
        const transactions = getTransactionsWithJoins();
        const transaction = transactions.find(t => t.external_code === req.params.id);
        
        if (transaction) {
            res.json({
                success: true,
                message: 'Transacción encontrada',
                data: transaction,
                timestamp: new Date().toISOString()
            });
        } else {
            res.status(404).json({
                success: false,
                message: 'Transacción no encontrada',
                timestamp: new Date().toISOString()
            });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/transactions', (req, res) => {
    try {
        const { full_name, email, amount, platform, status } = req.body;
        
        if (!full_name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Datos requeridos: full_name, email'
            });
        }

        // Crear nueva transacción
        const newTransactionId = Math.max(...mockData.transactions.map(t => t.transaction_id)) + 1;
        const newInvoiceId = Math.max(...mockData.invoices.map(i => i.invoice_id)) + 1;
        const newCustomerId = Math.max(...mockData.customers.map(c => c.customer_id)) + 1;
        
        // Agregar nuevo cliente
        const newCustomer = {
            customer_id: newCustomerId,
            full_name: full_name,
            email: email
        };
        mockData.customers.push(newCustomer);
        
        // Agregar nueva factura
        const newInvoice = {
            invoice_id: newInvoiceId,
            invoice_number: `FAC${String(newInvoiceId).padStart(3, '0')}`,
            customer_id: newCustomerId,
            total_amount: amount || 50000,
            status: status === 'Completada' ? 'PAID' : status === 'Fallida' ? 'FAILED' : 'PENDING'
        };
        mockData.invoices.push(newInvoice);
        
        // Agregar nueva transacción
        const platformId = mockData.platforms.find(p => p.platform_name === platform)?.platform_id || 1;
        const newTransaction = {
            transaction_id: newTransactionId,
            invoice_id: newInvoiceId,
            platform_id: platformId,
            amount: amount || 50000,
            transaction_date: new Date().toISOString(),
            external_ref: `TXN${String(newTransactionId).padStart(3, '0')}`
        };
        mockData.transactions.push(newTransaction);

        res.status(201).json({
            success: true,
            message: 'Transacción creada exitosamente',
            data: {
                full_name: full_name,
                email: email,
                amount: amount || 50000,
                platform: platform || 'Nequi',
                status: status || 'Pendiente',
                external_code: newTransaction.external_ref
            },
            id: newTransactionId,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.put('/api/transactions/:id', (req, res) => {
    try {
        const transaction = mockData.transactions.find(t => t.external_ref === req.params.id);
        
        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: 'Transacción no encontrada'
            });
        }

        // Actualizar datos
        if (req.body.amount) transaction.amount = req.body.amount;
        if (req.body.transaction_date) transaction.transaction_date = req.body.transaction_date;
        if (req.body.platform_id) transaction.platform_id = req.body.platform_id;
        
        // Actualizar factura relacionada si se cambia el status
        if (req.body.status) {
            const invoice = mockData.invoices.find(inv => inv.invoice_id === transaction.invoice_id);
            if (invoice) {
                invoice.status = req.body.status === 'Completada' ? 'PAID' : 
                               req.body.status === 'Fallida' ? 'FAILED' : 'PENDING';
            }
        }
        
        res.json({
            success: true,
            message: 'Transacción actualizada exitosamente',
            data: transaction,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.delete('/api/transactions/:id', (req, res) => {
    try {
        const index = mockData.transactions.findIndex(t => t.external_ref === req.params.id);
        
        if (index === -1) {
            return res.status(404).json({
                success: false,
                message: 'Transacción no encontrada'
            });
        }

        mockData.transactions.splice(index, 1);
        
        res.json({
            success: true,
            message: 'Transacción eliminada exitosamente',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/transactions/stats', (req, res) => {
    try {
        const transactions = getTransactionsWithJoins();
        
        const stats = {
            total_transactions: transactions.length,
            total_amount: transactions.reduce((sum, t) => sum + parseFloat(t.amount), 0),
            paid_transactions: transactions.filter(t => t.status === 'Completada').length,
            pending_transactions: transactions.filter(t => t.status === 'Pendiente').length,
            failed_transactions: transactions.filter(t => t.status === 'Fallida').length,
            platforms: {},
            monthly_totals: {}
        };
        
        // Estadísticas por plataforma
        transactions.forEach(transaction => {
            const platform = transaction.platform;
            if (!stats.platforms[platform]) {
                stats.platforms[platform] = { count: 0, total: 0 };
            }
            stats.platforms[platform].count++;
            stats.platforms[platform].total += parseFloat(transaction.amount);
        });
        
        // Estadísticas mensuales
        transactions.forEach(transaction => {
            const month = transaction.billing_period;
            if (!stats.monthly_totals[month]) {
                stats.monthly_totals[month] = 0;
            }
            stats.monthly_totals[month] += parseFloat(transaction.amount);
        });
        
        res.json({
            success: true,
            message: 'Estadísticas obtenidas exitosamente',
            data: stats,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/customers', (req, res) => {
    try {
        res.json({
            success: true,
            message: 'Clientes obtenidos exitosamente',
            data: mockData.customers,
            count: mockData.customers.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/customers', (req, res) => {
    try {
        const { full_name, email } = req.body;
        
        if (!full_name || !email) {
            return res.status(400).json({
                success: false,
                message: 'Datos requeridos: full_name, email'
            });
        }

        const newCustomerId = Math.max(...mockData.customers.map(c => c.customer_id)) + 1;
        const newCustomer = {
            customer_id: newCustomerId,
            full_name: full_name,
            email: email
        };

        mockData.customers.push(newCustomer);

        res.status(201).json({
            success: true,
            message: 'Cliente creado exitosamente',
            data: newCustomer,
            id: newCustomerId,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/platforms', (req, res) => {
    try {
        res.json({
            success: true,
            message: 'Plataformas obtenidas exitosamente',
            data: mockData.platforms,
            count: mockData.platforms.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/api/invoices', (req, res) => {
    try {
        res.json({
            success: true,
            message: 'Facturas obtenidas exitosamente',
            data: mockData.invoices,
            count: mockData.invoices.length,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/invoices', (req, res) => {
    try {
        const { invoice_number, customer_id, total_amount, status } = req.body;
        
        if (!invoice_number || !customer_id || !total_amount) {
            return res.status(400).json({
                success: false,
                message: 'Datos requeridos: invoice_number, customer_id, total_amount'
            });
        }

        const newInvoiceId = Math.max(...mockData.invoices.map(i => i.invoice_id)) + 1;
        const newInvoice = {
            invoice_id: newInvoiceId,
            invoice_number: invoice_number,
            customer_id: parseInt(customer_id),
            total_amount: parseFloat(total_amount),
            status: status || 'PENDING'
        };

        mockData.invoices.push(newInvoice);

        res.status(201).json({
            success: true,
            message: 'Factura creada exitosamente',
            data: newInvoice,
            id: newInvoiceId,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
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
            'POST /api/invoices'
        ]
    });
});

// Arrancar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📊 API REST disponible en http://localhost:${PORT}/api`);
    console.log(`🧪 Página de prueba en http://localhost:${PORT}/api-test`);
    console.log(`📱 Aplicación principal en http://localhost:${PORT}`);
    console.log('✅ API REST inicializada correctamente');
});
