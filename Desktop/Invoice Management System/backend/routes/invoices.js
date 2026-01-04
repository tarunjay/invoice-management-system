const express = require('express');
const router = express.Router();
const db = require('../database');

// Middleware to verify if needed, but for simplicity we assume frontend sends requests. 
// In a real app, we should verify JWT token here.

// Get All Invoices
router.get('/', (req, res) => {
    const sql = `SELECT * FROM invoices ORDER BY date DESC`; // Default sort
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(500).json({ message: 'Database error', error: err.message });
        }
        res.json(rows);
    });
});

// Create Invoice
router.post('/', (req, res) => {
    const { invoice_number, client_name, date, amount, status } = req.body;

    if (!invoice_number || !client_name || !date || !amount || !status) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const sql = `INSERT INTO invoices (invoice_number, client_name, date, amount, status) VALUES (?, ?, ?, ?, ?)`;
    db.run(sql, [invoice_number, client_name, date, amount, status], function (err) {
        if (err) {
            if (err.message.includes('UNIQUE constraint failed')) {
                return res.status(400).json({ message: 'Invoice number must be unique' });
            }
            return res.status(500).json({ message: 'Database error', error: err.message });
        }
        res.status(201).json({ message: 'Invoice created successfully', id: this.lastID });
    });
});

// Update Invoice
router.put('/:id', (req, res) => {
    const { invoice_number, client_name, date, amount, status } = req.body;
    const { id } = req.params;

    const sql = `UPDATE invoices SET invoice_number = ?, client_name = ?, date = ?, amount = ?, status = ? WHERE id = ?`;
    db.run(sql, [invoice_number, client_name, date, amount, status, id], function (err) {
        if (err) {
            return res.status(500).json({ message: 'Database error', error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ message: 'Invoice not found' });
        }
        res.json({ message: 'Invoice updated successfully' });
    });
});

// Delete Invoice
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    const sql = `DELETE FROM invoices WHERE id = ?`;
    db.run(sql, [id], function (err) {
        if (err) {
            return res.status(500).json({ message: 'Database error', error: err.message });
        }
        if (this.changes === 0) {
            return res.status(404).json({ message: 'Invoice not found' });
        }
        res.json({ message: 'Invoice deleted successfully' });
    });
});

module.exports = router;
