# ExpertSoft

A modern web application for managing and visualizing financial transactions with an elegant user interface

## Features

- **Modern interface**: Responsive design with gradients and visual effects
- **Complete REST API**: Endpoints for CRUD operations and CSV file uploads
- **Simulated data**: JavaScript-simulated database
- **Interactive functionalities**: 
  - Load transaction data
  - Refresh data
  - Add new transactions
  - Upload CSV files from Postman
- **Visual states**: Status indicators for transactions (Paid, Pending)
- **Data formatting**: Properly formatted dates and currencies
- **Responsive**: Works on mobile and desktop devices

## Project Structure

```
Prueba_desempe-o_SQL/
├── css/
│   └── index.css                    # Application styles
├── js/
│   ├── database.js                  # Database simulation
│   ├── api.js                      # Simulated API for transactions
│   └── app.js                      # Main application logic
├── scripts/
│   └── db_script.sql               # MySQL database creation script
├── normalizado/
│   └── normalizado.csv             # Normalized data file
├── uploads/                         # Directory for uploaded CSV files
├── server.js                        # Main server with file functionality
├── server-simple.js                 # Basic server (without files)
├── index.html                       # Main page
├── INSTRUCCIONES_CRUD_POSTMAN.md   # CRUD instructions for Postman
├── README_INSTRUCCIONES.md          # Instructions guide
└── README.md                        # This file
```

## Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Modern styles with gradients and animations
- **JavaScript (ES6+)**: Complete application logic
- **Node.js**: Backend server with Express
- **Express.js**: Web framework for REST API
- **Multer**: Middleware for file handling
- **Font Awesome**: Icons

## Functionalities

### 1. Transaction Visualization
- Table with complete transaction information
- Columns: Name, ID, Address, Email, Transaction ID, Date, Time, Amounts, Status, etc.

### 2. Transaction States
- **Paid**: Green with visual indicator
- **Pending**: Red with visual indicator
- **Unknown**: Gray with visual indicator

### 3. Action Buttons
- **Refresh Data**: Reloads table data
- **Add Transaction**: Adds a new simulated transaction

### 4. Data Formatting
- Dates in Spanish format (dd/mm/yyyy)
- Currencies in Colombian peso format
- Time in 24h format

### 5. Complete REST API
- **CRUD operations**: GET, POST, PUT, DELETE for transactions, customers, invoices
- **CSV file upload**: Dedicated endpoint for CSV files
- **Filters**: By status, platform, result limits

## How to Use

### **1. Initial Setup:**
```bash
# Install dependencies
npm install

# Start server (development mode)
npm run dev

# Start server (production mode)
npm start
```

### **2. Application Access:**
- **Server**: `http://localhost:3000`
- **REST API**: `http://localhost:3000/api`
- **Main application**: `http://localhost:3000`

### **3. API Usage:**
- **Complete documentation**: See instruction files in project root
- **Postman**: Configure collection with base URL `http://localhost:3000`
- **CSV files**: Upload using endpoint `POST /api/upload-csv`

## API Endpoints

### **CRUD Operations:**
```
GET    /api/transactions          - Get transactions
GET    /api/transactions/:id      - Get specific transaction
POST   /api/transactions          - Create transaction
PUT    /api/transactions/:id      - Update transaction
DELETE /api/transactions/:id      - Delete transaction
GET    /api/transactions/stats    - Statistics
GET    /api/customers             - Get customers
POST   /api/customers             - Create customer
GET    /api/platforms             - Get platforms
GET    /api/invoices              - Get invoices
POST   /api/invoices              - Create invoice
```

### **File Operations:**
```
POST /api/upload-csv  - Upload CSV file
GET  /api/files       - List uploaded files
```

## Postman Documentation

### **Instruction Files:**
- **`INSTRUCCIONES_CRUD_POSTMAN.md`**: Basic CRUD operations
- **`README_INSTRUCCIONES.md`**: Main guide and navigation

### **Postman Configuration:**
- **Base URL**: `http://localhost:3000`
- **Headers**: `Content-Type: application/json`
- **For CSV files**: `Content-Type: multipart/form-data`

## Simulated Data

The application includes sample data with:
- 5 initial transactions
- Different states (Paid/Pending)
- Various payment platforms (PayPal, Stripe, MercadoPago, PayU)
- Realistic amounts in Colombian pesos

## System Architecture

### **Frontend (Pure JavaScript):**
- **Simulated Database** (`js/database.js`)
- **Simulated API** (`js/api.js`)
- **Main Application** (`js/app.js`)

### **Backend (Node.js + Express):**
- **Main Server** (`server.js`)
- **Simple Server** (`server-simple.js`)

## Highlighted Features

### **CSV File Upload:**
- File type validation (CSV only)
- Size limit (10MB maximum)
- Automatic storage in `uploads/` directory
- Dedicated endpoint to list files
- JSON responses with file information

### **Complete REST API:**
- CRUD operations for all entities
- Filters and query parameters
- Error handling and standardized responses
- CORS enabled for development
- Data validations

## Troubleshooting

### **Common Errors:**
- **Server won't start**: Check Node.js and dependencies
- **Files won't upload**: Check `csvFile` field and file type
- **CORS**: Use `http://localhost:3000` (not `127.0.0.1`)
- **API not responding**: Check that server is running

