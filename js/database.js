// Simulación de base de datos para el servidor
class Database {
    constructor() {
        this.transactions = [
            {
                id: 1,
                full_name: "Juan Pérez",
                email: "juan@email.com",
                amount: 50000,
                platform: "Nequi",
                status: "Pendiente",
                external_code: "TXN001",
                occurred_at: "2024-01-20T10:30:00.000Z",
                type: "Transferencia",
                invoice_number: "FAC001",
                billing_period: "2024-01",
                phone: "+57 300 123 4567",
                address: "Calle 123 #45-67, Bogotá, Colombia",
                amount_billed: 50000,
                amount_paid: 0
            },
            {
                id: 2,
                full_name: "María García",
                email: "maria@email.com",
                amount: 75000,
                platform: "Daviplata",
                status: "Completada",
                external_code: "TXN002",
                occurred_at: "2024-01-20T11:15:00.000Z",
                type: "Pago",
                invoice_number: "FAC002",
                billing_period: "2024-01",
                phone: "+57 310 987 6543",
                address: "Carrera 78 #12-34, Medellín, Colombia",
                amount_billed: 75000,
                amount_paid: 75000
            },
            {
                id: 3,
                full_name: "Carlos López",
                email: "carlos@email.com",
                amount: 100000,
                platform: "Nequi",
                status: "Fallida",
                external_code: "TXN003",
                occurred_at: "2024-01-20T12:00:00.000Z",
                type: "Transferencia",
                invoice_number: "FAC003",
                billing_period: "2024-01",
                phone: "+57 315 456 7890",
                address: "Avenida 5 #23-45, Cali, Colombia",
                amount_billed: 100000,
                amount_paid: 0
            }
        ];
        
        this.customers = [
            { id: 1, full_name: "Juan Pérez", email: "juan@email.com" },
            { id: 2, full_name: "María García", email: "maria@email.com" },
            { id: 3, full_name: "Carlos López", email: "carlos@email.com" }
        ];
        
        this.platforms = ["Nequi", "Daviplata", "PayPal", "Stripe"];
        
        this.invoices = [
            { id: 1, invoice_number: "FAC001", customer_id: 1, total_amount: 50000, status: "PENDING" },
            { id: 2, invoice_number: "FAC002", customer_id: 2, total_amount: 75000, status: "PAID" },
            { id: 3, invoice_number: "FAC003", customer_id: 3, total_amount: 100000, status: "FAILED" }
        ];
    }

    // Métodos para transacciones
    getAllTransactions() {
        return this.transactions;
    }

    getTransactionById(id) {
        return this.transactions.find(t => t.id == id);
    }

    createTransaction(transaction) {
        const newTransaction = {
            id: this.transactions.length + 1,
            ...transaction,
            external_code: `TXN${String(this.transactions.length + 1).padStart(3, '0')}`,
            occurred_at: new Date().toISOString()
        };
        this.transactions.push(newTransaction);
        return newTransaction;
    }

    updateTransaction(id, updates) {
        const index = this.transactions.findIndex(t => t.id == id);
        if (index !== -1) {
            this.transactions[index] = { ...this.transactions[index], ...updates };
            return this.transactions[index];
        }
        return null;
    }

    deleteTransaction(id) {
        const index = this.transactions.findIndex(t => t.id == id);
        if (index !== -1) {
            return this.transactions.splice(index, 1)[0];
        }
        return null;
    }

    getTransactionStats() {
        const total = this.transactions.length;
        const completed = this.transactions.filter(t => t.status === 'Completada').length;
        const pending = this.transactions.filter(t => t.status === 'Pendiente').length;
        const failed = this.transactions.filter(t => t.status === 'Fallida').length;
        
        return {
            total,
            completed,
            pending,
            failed,
            successRate: total > 0 ? (completed / total * 100).toFixed(2) : 0
        };
    }

    // Métodos para clientes
    getAllCustomers() {
        return this.customers;
    }

    createCustomer(customer) {
        const newCustomer = {
            id: this.customers.length + 1,
            ...customer
        };
        this.customers.push(newCustomer);
        return newCustomer;
    }

    // Métodos para plataformas
    getAllPlatforms() {
        return this.platforms;
    }

    // Métodos para facturas
    getAllInvoices() {
        return this.invoices;
    }

    createInvoice(invoice) {
        const newInvoice = {
            id: this.invoices.length + 1,
            ...invoice
        };
        this.invoices.push(newInvoice);
        return newInvoice;
    }
}

module.exports = Database;
