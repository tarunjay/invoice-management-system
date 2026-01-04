import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const InvoiceForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        invoice_number: '',
        client_name: '',
        date: '',
        amount: '',
        status: 'Pending'
    });
    const [error, setError] = useState('');

    useEffect(() => {
        if (isEditMode) {
            fetchInvoice();
        }
    }, [id]);

    const fetchInvoice = async () => {
        try {
            // Since we don't have a single invoice API endpoint in the requirements list (GET /invoices/:id is assumed or we filter from all), 
            // The prompt said: "PUT /invoices/:id -> update", "DELETE ...".
            // It said "GET /invoices -> get all invoices". It did NOT explicitly say "GET /invoices/:id".
            // However, it's standard. I will assume I can fetch all and find, OR I should have added GET /:id.
            // Let's rely on fetching all and finding one, OR add the endpoint. 
            // For robustness, I'll fetch all and find client-side if I don't want to modify backend now, 
            // BUT backend is easy to modify. Let's assume the backend endpoint handles GET /:id? 
            // My backend implementation: `router.get('/', ...)` gets all. I did NOT add `router.get('/:id')` in `invoices.js`.
            // I should add it, or just filter from all here if list is small. 
            // Better: Add GET /:id to backend.
            // For now, I will FILTER from GET ALL to handle it if I don't update backend this turn.

            const response = await fetch('http://localhost:5000/invoices');
            const data = await response.json();
            if (response.ok) {
                const invoice = data.find(inv => inv.id.toString() === id);
                if (invoice) {
                    setFormData({
                        invoice_number: invoice.invoice_number,
                        client_name: invoice.client_name,
                        date: invoice.date,
                        amount: invoice.amount,
                        status: invoice.status
                    });
                } else {
                    setError('Invoice not found');
                }
            }
        } catch (err) {
            setError('Error fetching invoice details');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!formData.invoice_number || !formData.client_name || !formData.date || !formData.amount) {
            setError('Please fill in all fields');
            return;
        }

        const url = isEditMode
            ? `http://localhost:5000/invoices/${id}`
            : 'http://localhost:5000/invoices';

        const method = isEditMode ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Operation failed');
            }

            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="container">
            <div className="card auth-form" style={{ maxWidth: '600px' }}>
                <h2>{isEditMode ? 'Edit Invoice' : 'Create New Invoice'}</h2>
                {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Invoice Number</label>
                        <input
                            name="invoice_number"
                            value={formData.invoice_number}
                            onChange={handleChange}
                            placeholder="e.g., INV-001"
                        />
                    </div>

                    <div className="form-group">
                        <label>Client Name</label>
                        <input
                            name="client_name"
                            value={formData.client_name}
                            onChange={handleChange}
                            placeholder="Client Name"
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Date</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group" style={{ flex: 1 }}>
                            <label>Amount</label>
                            <input
                                type="number"
                                step="0.01"
                                name="amount"
                                value={formData.amount}
                                onChange={handleChange}
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Status</label>
                        <select name="status" value={formData.status} onChange={handleChange}>
                            <option value="Pending">Pending</option>
                            <option value="Paid">Paid</option>
                            <option value="Unpaid">Unpaid</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button type="submit" style={{ flex: 1 }}>
                            {isEditMode ? 'Update Invoice' : 'Create Invoice'}
                        </button>
                        <button
                            type="button"
                            className="secondary"
                            style={{ flex: 1 }}
                            onClick={() => navigate('/')}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default InvoiceForm;
