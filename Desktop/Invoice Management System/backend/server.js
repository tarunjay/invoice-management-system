const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');
const authRoutes = require('./routes/auth');
const invoiceRoutes = require('./routes/invoices');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/auth', authRoutes);
app.use('/invoices', invoiceRoutes);

app.get('/', (req, res) => {
    res.send('Invoice Management System API');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
