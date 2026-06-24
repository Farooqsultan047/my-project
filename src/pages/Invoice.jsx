// App.jsx
import React, { useState, useEffect } from 'react';
import {
    Search,
    Plus,
    Edit,
    Trash2,
    X,
    CheckCircle,
    Clock,
    AlertCircle,
    Filter,
    LayoutDashboard,
    FileText,
    Users,
    Settings,
    Menu,
    ChevronLeft,
} from 'lucide-react';

// ============================================================
// DATA
// ============================================================
const initialInvoices = [
    { id: '#876364', name: 'Arrora Gaur', email: 'arroragaur@gmail.com', date: '12 Dec, 2020', status: 'Complete' },
    { id: '#876123', name: 'James Mullican', email: 'jamesmullican@gmail.com', date: '10 Dec, 2020', status: 'Pending' },
    { id: '#876213', name: 'Robert Bacins', email: 'robertbacins@gmail.com', date: '09 Dec, 2020', status: 'Complete' },
    { id: '#876987', name: 'Bethany Jackson', email: 'bethanyjackson@gmail.com', date: '09 Dec, 2020', status: 'Cancel' },
    { id: '#871345', name: 'Anne Jacob', email: 'annejacob@gmail.com', date: '10 Dec, 2020', status: 'Complete' },
    { id: '#872345', name: 'Bethany Jackson', email: 'bethanyjackson@gmail.com', date: '10 Dec, 2020', status: 'Pending' },
    { id: '#872346', name: 'James Mullican', email: 'jamesmullican@gmail.com', date: '10 Dec, 2020', status: 'Complete' },
    { id: '#873245', name: 'Jhon Deo', email: 'jhondeo32@gmail.com', date: '08 Dec, 2020', status: 'Complete' },
    { id: '#876364', name: 'Bethany Jackson', email: 'bethanyjackson@gmail.com', date: '02 Dec, 2020', status: 'Cancel' },
    { id: '#878769', name: 'James Mullican', email: 'jamesmullican@gmail.com', date: '01 Dec, 2020', status: 'Pending' },
];

// ============================================================
// STATUS BADGE
// ============================================================
const StatusBadge = ({ status }) => {
    const config = {
        Complete: { color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
        Pending: { color: 'bg-amber-100 text-amber-700', icon: Clock },
        Cancel: { color: 'bg-rose-100 text-rose-700', icon: X },
    };
    const { color, icon: Icon } = config[status] || config.Pending;
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${color}`}>
            <Icon className="w-3.5 h-3.5" />
            {status}
        </span>
    );
};

// ============================================================
// INVOICE FORM MODAL
// ============================================================
const InvoiceFormModal = ({ isOpen, onClose, onSave, invoice, isEditing }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        date: '',
        status: 'Pending',
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (invoice && isEditing) {
            setFormData({
                name: invoice.name,
                email: invoice.email,
                date: invoice.date,
                status: invoice.status,
            });
        } else {
            setFormData({ name: '', email: '', date: '', status: 'Pending' });
        }
        setErrors({});
    }, [invoice, isEditing, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.date.trim()) newErrors.date = 'Date is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        const newInvoice = {
            ...formData,
            id: isEditing ? invoice.id : `#${Math.floor(100000 + Math.random() * 900000)}`,
        };
        onSave(newInvoice);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {isEditing ? 'Edit Invoice' : 'Create New Invoice'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Customer Name</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                                errors.name ? 'border-rose-400 ring-1 ring-rose-400' : 'border-gray-200'
                            }`}
                        />
                        {errors.name && <p className="mt-1 text-sm text-rose-500">{errors.name}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john@example.com"
                            className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                                errors.email ? 'border-rose-400 ring-1 ring-rose-400' : 'border-gray-200'
                            }`}
                        />
                        {errors.email && <p className="mt-1 text-sm text-rose-500">{errors.email}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Invoice Date</label>
                        <input
                            type="text"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            placeholder="12 Dec, 2020"
                            className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                                errors.date ? 'border-rose-400 ring-1 ring-rose-400' : 'border-gray-200'
                            }`}
                        />
                        {errors.date && <p className="mt-1 text-sm text-rose-500">{errors.date}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
                        >
                            <option value="Complete">Complete</option>
                            <option value="Pending">Pending</option>
                            <option value="Cancel">Cancel</option>
                        </select>
                    </div>
                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition shadow-sm"
                        >
                            {isEditing ? 'Update Invoice' : 'Create Invoice'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// ============================================================
// DELETE CONFIRMATION MODAL
// ============================================================
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, invoice }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
                <div className="flex items-center justify-center w-14 h-14 bg-rose-100 rounded-full mx-auto mb-4">
                    <Trash2 className="w-7 h-7 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-center text-gray-800 mb-2">Delete Invoice</h3>
                <p className="text-center text-gray-500 text-sm mb-6">
                    Are you sure you want to delete invoice <span className="font-medium text-gray-700">{invoice?.id}</span> for{' '}
                    <span className="font-medium text-gray-700">{invoice?.name}</span>? This action cannot be undone.
                </p>
                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 px-4 py-2.5 bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-700 transition"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

// ============================================================
// SIDEBAR COMPONENT
// ============================================================
const Sidebar = ({ isOpen, toggleSidebar }) => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', active: false },
        { icon: FileText, label: 'Invoices', active: true },
        { icon: Users, label: 'Customers', active: false },
        { icon: Settings, label: 'Settings', active: false },
    ];

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/30 z-40 lg:hidden"
                    onClick={toggleSidebar}
                />
            )}

            <aside
                className={`
                    fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50
                    transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : '-translate-x-full'}
                    lg:translate-x-0 lg:static lg:z-auto
                    flex flex-col
                `}
            >
                <div className="flex items-center justify-between h-16 px-6 border-b border-gray-100">
                    <span className="text-xl font-bold text-indigo-600">InvoicePro</span>
                    <button onClick={toggleSidebar} className="lg:hidden p-1 hover:bg-gray-100 rounded">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <nav className="flex-1 px-3 py-6 space-y-1">
                    {navItems.map((item) => (
                        <a
                            key={item.label}
                            href="#"
                            className={`
                                flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition
                                ${item.active
                                    ? 'bg-indigo-50 text-indigo-700'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }
                            `}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-100 text-xs text-gray-400">
                    <p>© 2025 InvoicePro</p>
                    <p className="mt-0.5">v2.0.0</p>
                </div>
            </aside>
        </>
    );
};

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
    const [invoices, setInvoices] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [editingInvoice, setEditingInvoice] = useState(null);
    const [deletingInvoice, setDeletingInvoice] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        setInvoices(initialInvoices);
    }, []);

    const filteredInvoices = invoices.filter((inv) => {
        const matchesSearch =
            inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            inv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            inv.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const sortedInvoices = [...filteredInvoices].sort((a, b) => {
        const dateA = new Date(a.date.replace(',', ''));
        const dateB = new Date(b.date.replace(',', ''));
        return dateB - dateA;
    });

    const handleCreate = (newInvoice) => setInvoices((prev) => [newInvoice, ...prev]);
    const handleUpdate = (updatedInvoice) =>
        setInvoices((prev) => prev.map((inv) => (inv.id === updatedInvoice.id ? updatedInvoice : inv)));
    const handleDelete = () => {
        if (deletingInvoice) {
            setInvoices((prev) => prev.filter((inv) => inv.id !== deletingInvoice.id));
            setDeletingInvoice(null);
            setIsDeleteOpen(false);
        }
    };

    const openEditForm = (invoice) => {
        setEditingInvoice(invoice);
        setIsFormOpen(true);
    };
    const openDeleteConfirm = (invoice) => {
        setDeletingInvoice(invoice);
        setIsDeleteOpen(true);
    };
    const closeForm = () => {
        setIsFormOpen(false);
        setEditingInvoice(null);
    };
    const closeDelete = () => {
        setIsDeleteOpen(false);
        setDeletingInvoice(null);
    };
    const handleFormSave = (invoice) => {
        editingInvoice ? handleUpdate(invoice) : handleCreate(invoice);
        closeForm();
    };

    const statuses = ['All', ...new Set(invoices.map((inv) => inv.status))];
    const toggleSidebar = () => setSidebarOpen((prev) => !prev);

    return (
        <div className="flex h-screen bg-gray-50/50 overflow-hidden">
            {/* Sidebar */}
            <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

            {/* Main content area – shifted to the right */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top header with mobile menu toggle */}
                <header className="bg-white border-b border-gray-200 px-4 md:px-6 h-16 flex items-center justify-between shrink-0">
                    <button
                        onClick={toggleSidebar}
                        className="p-2 -ml-2 rounded-lg hover:bg-gray-100 lg:hidden"
                    >
                        <Menu className="w-5 h-5 text-gray-600" />
                    </button>
                    <div className="flex items-center gap-3 ml-auto">
                        <span className="text-sm text-gray-600 hidden sm:inline">Welcome, Admin</span>
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-sm">
                            A
                        </div>
                    </div>
                </header>

                {/* Scrollable content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6">
                    <div className="max-w-7xl mx-auto">
                        {/* Page Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">
                                    Invoices
                                </h1>
                                <p className="text-gray-500 text-sm">Manage all your invoices in one place</p>
                            </div>
                            <button
                                onClick={() => {
                                    setEditingInvoice(null);
                                    setIsFormOpen(true);
                                }}
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition shadow-sm shadow-indigo-200"
                            >
                                <Plus className="w-5 h-5" />
                                New Invoice
                            </button>
                        </div>

                        {/* Filters & Search */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                            <div className="relative flex-1">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search by ID, name, or email..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <Filter className="w-4.5 h-4.5 text-gray-400" />
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white min-w-[130px]"
                                >
                                    {statuses.map((status) => (
                                        <option key={status} value={status}>{status}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total</p>
                                <p className="text-2xl font-bold text-gray-800">{invoices.length}</p>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Complete</p>
                                <p className="text-2xl font-bold text-emerald-600">
                                    {invoices.filter((i) => i.status === 'Complete').length}
                                </p>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Pending</p>
                                <p className="text-2xl font-bold text-amber-600">
                                    {invoices.filter((i) => i.status === 'Pending').length}
                                </p>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Cancelled</p>
                                <p className="text-2xl font-bold text-rose-600">
                                    {invoices.filter((i) => i.status === 'Cancel').length}
                                </p>
                            </div>
                        </div>

                        {/* Table */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-sm">
                                    <thead>
                                        <tr className="bg-gray-50/80 border-b border-gray-100">
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Invoice ID</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Email</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {sortedInvoices.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="px-6 py-12 text-center text-gray-400">
                                                    <div className="flex flex-col items-center gap-2">
                                                        <Search className="w-8 h-8 text-gray-300" />
                                                        <p className="text-sm">No invoices found</p>
                                                        <p className="text-xs">Try adjusting your search or filter</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        ) : (
                                            sortedInvoices.map((invoice) => (
                                                <tr key={invoice.id + invoice.email} className="hover:bg-indigo-50/30 transition-colors">
                                                    <td className="px-6 py-4 font-mono text-sm font-medium text-indigo-600">{invoice.id}</td>
                                                    <td className="px-6 py-4 font-medium text-gray-800">{invoice.name}</td>
                                                    <td className="px-6 py-4 text-gray-500 hidden md:table-cell">{invoice.email}</td>
                                                    <td className="px-6 py-4 text-gray-600">{invoice.date}</td>
                                                    <td className="px-6 py-4"><StatusBadge status={invoice.status} /></td>
                                                    <td className="px-6 py-4 text-right">
                                                        <div className="flex items-center justify-end gap-2">
                                                            <button
                                                                onClick={() => openEditForm(invoice)}
                                                                className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                                                                title="Edit"
                                                            >
                                                                <Edit className="w-4.5 h-4.5" />
                                                            </button>
                                                            <button
                                                                onClick={() => openDeleteConfirm(invoice)}
                                                                className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                                                                title="Delete"
                                                            >
                                                                <Trash2 className="w-4.5 h-4.5" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="mt-4 text-xs text-gray-400 text-center">
                            Showing {sortedInvoices.length} of {invoices.length} invoices
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            <InvoiceFormModal
                isOpen={isFormOpen}
                onClose={closeForm}
                onSave={handleFormSave}
                invoice={editingInvoice}
                isEditing={!!editingInvoice}
            />
            <DeleteConfirmModal
                isOpen={isDeleteOpen}
                onClose={closeDelete}
                onConfirm={handleDelete}
                invoice={deletingInvoice}
            />
        </div>
    );
}