// API REST para manejo de respuestas
class RESTAPI {
    constructor() {
        this.db = null;
        this.transactionAPI = null;
    }

    // Inicializar con dependencias
    initialize(db, transactionAPI) {
        this.db = db;
        this.transactionAPI = transactionAPI;
    }

    // Manejar requests de la API
    handleRequest(method, path, body = null, query = {}) {
        try {
            if (!this.db) {
                return {
                    status: 500,
                    body: JSON.stringify({ success: false, error: "Base de datos no inicializada" })
                };
            }

            // Parsear el path
            const pathParts = path.split('/');
            const resource = pathParts[2]; // /api/transactions -> transactions
            const id = pathParts[3]; // /api/transactions/1 -> 1

            switch (method) {
                            case 'GET':
                return this.handleGET(resource, id, query, path);
                case 'POST':
                    return this.handlePOST(resource, body);
                case 'PUT':
                    return this.handlePUT(resource, id, body);
                case 'DELETE':
                    return this.handleDELETE(resource, id);
                default:
                    return {
                        status: 405,
                        body: JSON.stringify({ success: false, error: "Método no permitido" })
                    };
            }
        } catch (error) {
            return {
                status: 500,
                body: JSON.stringify({ success: false, error: error.message })
            };
        }
    }

    // Manejar GET requests
    handleGET(resource, id, query, path) {
        switch (resource) {
            case 'transactions':
                if (id === 'stats') {
                    const stats = this.db.getTransactionStats();
                    return {
                        status: 200,
                        body: JSON.stringify({ success: true, data: stats })
                    };
                } else if (id) {
                    const transaction = this.db.getTransactionById(id);
                    if (transaction) {
                        return {
                            status: 200,
                            body: JSON.stringify({ success: true, data: transaction })
                        };
                    } else {
                        return {
                            status: 404,
                            body: JSON.stringify({ success: false, error: "Transacción no encontrada" })
                        };
                    }
                } else {
                    let transactions = this.db.getAllTransactions();
                    
                    // Aplicar filtros si existen
                    if (query.status) {
                        transactions = transactions.filter(t => t.status === query.status);
                    }
                    if (query.platform) {
                        transactions = transactions.filter(t => t.platform === query.platform);
                    }
                    if (query.type) {
                        transactions = transactions.filter(t => t.type === query.type);
                    }
                    if (query.billing_period) {
                        transactions = transactions.filter(t => t.billing_period === query.billing_period);
                    }
                    if (query.limit) {
                        transactions = transactions.slice(0, parseInt(query.limit));
                    }
                    
                    return {
                        status: 200,
                        body: JSON.stringify({ 
                            success: true, 
                            data: transactions,
                            count: transactions.length
                        })
                    };
                }
                break;

            case 'customers':
                const customers = this.db.getAllCustomers();
                return {
                    status: 200,
                    body: JSON.stringify({ success: true, data: customers })
                };

            case 'platforms':
                const platforms = this.db.getAllPlatforms();
                return {
                    status: 200,
                    body: JSON.stringify({ success: true, data: platforms })
                };

            case 'invoices':
                const invoices = this.db.getAllInvoices();
                return {
                    status: 200,
                    body: JSON.stringify({ success: true, data: invoices })
                };

            default:
                return {
                    status: 404,
                    body: JSON.stringify({ success: false, error: "Recurso no encontrado" })
                };
        }
    }

    // Manejar POST requests
    handlePOST(resource, body) {
        switch (resource) {
            case 'transactions':
                const newTransaction = this.db.createTransaction(body);
                return {
                    status: 201,
                    body: JSON.stringify({ 
                        success: true, 
                        message: "Transacción creada exitosamente",
                        data: newTransaction
                    })
                };

            case 'customers':
                const newCustomer = this.db.createCustomer(body);
                return {
                    status: 201,
                    body: JSON.stringify({ 
                        success: true, 
                        message: "Cliente creado exitosamente",
                        data: newCustomer
                    })
                };

            case 'invoices':
                const newInvoice = this.db.createInvoice(body);
                return {
                    status: 201,
                    body: JSON.stringify({ 
                        success: true, 
                        message: "Factura creada exitosamente",
                        data: newInvoice
                    })
                };

            default:
                return {
                    status: 404,
                    body: JSON.stringify({ success: false, error: "Recurso no encontrado" })
                };
        }
    }

    // Manejar PUT requests
    handlePUT(resource, id, body) {
        switch (resource) {
            case 'transactions':
                const updatedTransaction = this.db.updateTransaction(id, body);
                if (updatedTransaction) {
                    return {
                        status: 200,
                        body: JSON.stringify({ 
                            success: true, 
                            message: "Transacción actualizada exitosamente",
                            data: updatedTransaction
                        })
                    };
                } else {
                    return {
                        status: 404,
                        body: JSON.stringify({ success: false, error: "Transacción no encontrada" })
                    };
                }

            default:
                return {
                    status: 404,
                    body: JSON.stringify({ success: false, error: "Recurso no encontrado" })
                };
        }
    }

    // Manejar DELETE requests
    handleDELETE(resource, id) {
        switch (resource) {
            case 'transactions':
                const deletedTransaction = this.db.deleteTransaction(id);
                if (deletedTransaction) {
                    return {
                        status: 200,
                        body: JSON.stringify({ 
                            success: true, 
                            message: "Transacción eliminada exitosamente",
                            data: deletedTransaction
                        })
                    };
                } else {
                    return {
                        status: 404,
                        body: JSON.stringify({ success: false, error: "Transacción no encontrada" })
                    };
                }

            default:
                return {
                    status: 404,
                    body: JSON.stringify({ success: false, error: "Recurso no encontrado" })
                };
        }
    }
}

module.exports = RESTAPI;
