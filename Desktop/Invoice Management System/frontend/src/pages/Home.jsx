import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
    const [invoices, setInvoices] = useState([]);
    const [filterStatus, setFilterStatus] = useState('All');
    const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        fetchInvoices();
    }, [navigate]);

    const fetchInvoices = async () => {
        try {
            const response = await fetch('http://localhost:5000/invoices');
            const data = await response.json();
            if (response.ok) {
                setInvoices(data);
            } else {
                console.error('Failed to fetch invoices');
            }
        } catch (error) {
            console.error('Error fetching invoices:', error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this invoice?')) return;

        try {
            const response = await fetch(`http://localhost:5000/invoices/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setInvoices(invoices.filter(inv => inv.id !== id));
            } else {
                alert('Failed to delete invoice');
            }
        } catch (error) {
            console.error('Error deleting invoice:', error);
        }
    };

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    // Filter and Sort Logic
    const filteredInvoices = invoices.filter(inv => {
        if (filterStatus === 'All') return true;
        return inv.status === filterStatus;
    });

    const sortedInvoices = [...filteredInvoices].sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
            return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
            return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
    });

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className="container">
            <nav className="nav">
                <h2>Invoice Manager</h2>
                <div>
                    <span>Welcome!</span>
                    <button onClick={handleLogout} className="secondary" style={{ marginLeft: '1rem' }}>Logout</button>
                </div>
            </nav>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3>Invoices</h3>
                <Link to="/invoice/new">
                    <button>+ Add Invoice</button>
                </Link>
            </div>

            <div className="card" style={{ padding: '1rem' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                        <label>Filter by Status:</label>
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                            <option value="All">All</option>
                            <option value="Paid">Paid</option>
                            <option value="Unpaid">Unpaid</option>
                            <option value="Pending">Pending</option>
                        </select>
                    </div>
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Invoice #</th>
                                <th>Client</th>
                                <th onClick={() => handleSort('date')} style={{ cursor: 'pointer' }}>
                                    Date {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th onClick={() => handleSort('amount')} style={{ cursor: 'pointer' }}>
                                    Amount {sortConfig.key === 'amount' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                                </th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedInvoices.length > 0 ? (
                                sortedInvoices.map(inv => (
                                    <tr key={inv.id}>
                                        <td>{inv.invoice_number}</td>
                                        <td>{inv.client_name}</td>
                                        <td>{inv.date}</td>
                                        <td>${Number(inv.amount).toFixed(2)}</td>
                                        <td>
                                            <span className={`status ${inv.status.toLowerCase()}`}>
                                                {inv.status}
                                            </span>
                                        </td>
                                        <td className="actions">
                                            <Link to={`/invoice/${inv.id}`}>
                                                <button className="secondary" style={{ padding: '0.25rem 0.5rem' }}>Edit</button>
                                            </Link>
                                            <button
                                                className="danger"
                                                style={{ padding: '0.25rem 0.5rem' }}
                                                onClick={() => handleDelete(inv.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center' }}>No invoices found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Home;
