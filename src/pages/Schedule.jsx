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
    List,
    LayoutGrid,
    Clock as ClockIcon,
    Calendar,
    MoreVertical,
    GripVertical,
} from 'lucide-react';

// ============================================================
// SAMPLE TASK DATA
// ============================================================
const initialTasks = [
    {
        id: 1,
        title: 'Dashboard Design',
        description: 'Design the main dashboard layout',
        status: 'Doing',
        priority: 'High',
        dueDate: '2025-01-15',
        time: '09:00',
    },
    {
        id: 2,
        title: 'Logo Design',
        description: 'Create new company logo',
        status: 'Doing',
        priority: 'Medium',
        dueDate: '2025-01-20',
        time: '10:30',
    },
    {
        id: 3,
        title: 'Web Design',
        description: 'Finalize website design',
        status: 'Doing',
        priority: 'High',
        dueDate: '2025-01-18',
        time: '14:00',
    },
    {
        id: 4,
        title: 'User Research',
        description: 'Conduct user interviews',
        status: 'To Do',
        priority: 'Low',
        dueDate: '2025-01-25',
        time: '11:00',
    },
    {
        id: 5,
        title: 'Prototype Testing',
        description: 'Test the interactive prototype',
        status: 'To Do',
        priority: 'Medium',
        dueDate: '2025-01-22',
        time: '13:00',
    },
    {
        id: 6,
        title: 'Deploy to Production',
        description: 'Deploy the application',
        status: 'Done',
        priority: 'High',
        dueDate: '2025-01-12',
        time: '16:00',
    },
    {
        id: 7,
        title: 'Write Documentation',
        description: 'Write user manual',
        status: 'Done',
        priority: 'Low',
        dueDate: '2025-01-10',
        time: '09:30',
    },
    {
        id: 8,
        title: 'Code Review',
        description: 'Review pull requests',
        status: 'To Do',
        priority: 'High',
        dueDate: '2025-01-28',
        time: '15:00',
    },
];

// ============================================================
// PRIORITY BADGE
// ============================================================
const PriorityBadge = ({ priority }) => {
    const config = {
        High: { color: 'bg-rose-100 text-rose-700', icon: AlertCircle },
        Medium: { color: 'bg-amber-100 text-amber-700', icon: Clock },
        Low: { color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle },
    };
    const { color, icon: Icon } = config[priority] || config.Low;
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
            <Icon className="w-3 h-3" />
            {priority}
        </span>
    );
};

// ============================================================
// STATUS BADGE
// ============================================================
const StatusBadge = ({ status }) => {
    const config = {
        'To Do': 'bg-blue-100 text-blue-700',
        'Doing': 'bg-amber-100 text-amber-700',
        'Done': 'bg-emerald-100 text-emerald-700',
    };
    return (
        <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${config[status] || config['To Do']}`}>
            {status}
        </span>
    );
};

// ============================================================
// TASK FORM MODAL
// ============================================================
const TaskFormModal = ({ isOpen, onClose, onSave, task, isEditing }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'To Do',
        priority: 'Medium',
        dueDate: '',
        time: '',
    });
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (task && isEditing) {
            setFormData({
                title: task.title,
                description: task.description,
                status: task.status,
                priority: task.priority,
                dueDate: task.dueDate,
                time: task.time,
            });
        } else {
            setFormData({
                title: '',
                description: '',
                status: 'To Do',
                priority: 'Medium',
                dueDate: '',
                time: '',
            });
        }
        setErrors({});
    }, [task, isEditing, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.dueDate) newErrors.dueDate = 'Due date is required';
        if (!formData.time) newErrors.time = 'Time is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        const newTask = {
            ...formData,
            id: isEditing ? task.id : Date.now(), // simple unique id
        };
        onSave(newTask);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
                    <h2 className="text-xl font-semibold text-gray-800">
                        {isEditing ? 'Edit Task' : 'Create New Task'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                        <X className="w-5 h-5 text-gray-500" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Task Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                                errors.title ? 'border-rose-400 ring-1 ring-rose-400' : 'border-gray-200'
                            }`}
                        />
                        {errors.title && <p className="mt-1 text-sm text-rose-500">{errors.title}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="3"
                            placeholder="Describe the task"
                            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                        />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
                            >
                                <option value="To Do">To Do</option>
                                <option value="Doing">Doing</option>
                                <option value="Done">Done</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Priority</label>
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white"
                            >
                                <option value="Low">Low</option>
                                <option value="Medium">Medium</option>
                                <option value="High">High</option>
                            </select>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Due Date</label>
                            <input
                                type="date"
                                name="dueDate"
                                value={formData.dueDate}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                                    errors.dueDate ? 'border-rose-400 ring-1 ring-rose-400' : 'border-gray-200'
                                }`}
                            />
                            {errors.dueDate && <p className="mt-1 text-sm text-rose-500">{errors.dueDate}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">Time</label>
                            <input
                                type="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition ${
                                    errors.time ? 'border-rose-400 ring-1 ring-rose-400' : 'border-gray-200'
                                }`}
                            />
                            {errors.time && <p className="mt-1 text-sm text-rose-500">{errors.time}</p>}
                        </div>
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
                            {isEditing ? 'Update Task' : 'Create Task'}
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
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, task }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
                <div className="flex items-center justify-center w-14 h-14 bg-rose-100 rounded-full mx-auto mb-4">
                    <Trash2 className="w-7 h-7 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-center text-gray-800 mb-2">Delete Task</h3>
                <p className="text-center text-gray-500 text-sm mb-6">
                    Are you sure you want to delete "<span className="font-medium text-gray-700">{task?.title}</span>"?
                    This action cannot be undone.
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
// SIDEBAR
// ============================================================
const Sidebar = ({ isOpen, toggleSidebar }) => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard' },
        { icon: FileText, label: 'Tasks', active: true },
        { icon: Users, label: 'Team' },
        { icon: Settings, label: 'Settings' },
    ];

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={toggleSidebar} />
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
                    <span className="text-xl font-bold text-indigo-600">TaskFlow</span>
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
                    <p>© 2025 TaskFlow</p>
                </div>
            </aside>
        </>
    );
};

// ============================================================
// VIEW COMPONENTS
// ============================================================

// ---- LIST VIEW ----
const ListView = ({ tasks, onEdit, onDelete }) => {
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-gray-50/80 border-b border-gray-100">
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Task</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Description</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Priority</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Due Date</th>
                            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {tasks.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-12 text-center text-gray-400">
                                    <div className="flex flex-col items-center gap-2">
                                        <Search className="w-8 h-8 text-gray-300" />
                                        <p className="text-sm">No tasks found</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            tasks.map((task) => (
                                <tr key={task.id} className="hover:bg-indigo-50/30 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-800">{task.title}</td>
                                    <td className="px-6 py-4 text-gray-500 hidden md:table-cell max-w-xs truncate">
                                        {task.description}
                                    </td>
                                    <td className="px-6 py-4"><StatusBadge status={task.status} /></td>
                                    <td className="px-6 py-4"><PriorityBadge priority={task.priority} /></td>
                                    <td className="px-6 py-4 text-gray-600">{task.dueDate}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => onEdit(task)}
                                                className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                                            >
                                                <Edit className="w-4.5 h-4.5" />
                                            </button>
                                            <button
                                                onClick={() => onDelete(task)}
                                                className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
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
    );
};

// ---- BOARD VIEW ----
const BoardView = ({ tasks, onEdit, onDelete }) => {
    const columns = ['To Do', 'Doing', 'Done'];
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {columns.map((status) => {
                const filtered = tasks.filter((t) => t.status === status);
                return (
                    <div key={status} className="bg-gray-50/80 rounded-2xl p-4 border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-gray-700">{status}</h3>
                            <span className="text-xs bg-white px-2.5 py-0.5 rounded-full border border-gray-200 text-gray-500">
                                {filtered.length}
                            </span>
                        </div>
                        <div className="space-y-3">
                            {filtered.length === 0 ? (
                                <p className="text-sm text-gray-400 text-center py-6">No tasks</p>
                            ) : (
                                filtered.map((task) => (
                                    <div
                                        key={task.id}
                                        className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
                                    >
                                        <div className="flex items-start justify-between">
                                            <h4 className="font-medium text-gray-800">{task.title}</h4>
                                            <div className="flex gap-1">
                                                <button
                                                    onClick={() => onEdit(task)}
                                                    className="p-1 text-gray-400 hover:text-indigo-600 rounded"
                                                >
                                                    <Edit className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    onClick={() => onDelete(task)}
                                                    className="p-1 text-gray-400 hover:text-rose-600 rounded"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">{task.description}</p>
                                        <div className="flex items-center justify-between mt-3">
                                            <PriorityBadge priority={task.priority} />
                                            <span className="text-xs text-gray-400">{task.dueDate}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

// ---- TIMELINE VIEW ----
const TimelineView = ({ tasks }) => {
    // Generate hours from 9 AM to 5 PM
    const hours = [];
    for (let i = 9; i <= 17; i++) {
        const hour = i > 12 ? i - 12 : i;
        const ampm = i >= 12 ? 'PM' : 'AM';
        hours.push({ value: i, label: `${hour}:00 ${ampm}` });
    }

    // Group tasks by hour
    const tasksByHour = hours.map((h) => {
        const hourTasks = tasks.filter((t) => {
            const taskHour = parseInt(t.time.split(':')[0]);
            return taskHour === h.value;
        });
        return { ...h, tasks: hourTasks };
    });

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 overflow-x-auto">
            <div className="min-w-[700px]">
                {/* Header with hours */}
                <div className="flex border-b border-gray-200 pb-3 mb-4">
                    <div className="w-24 flex-shrink-0 font-semibold text-gray-500 text-sm">Time</div>
                    <div className="flex-1 grid grid-cols-9 gap-1">
                        {hours.map((h) => (
                            <div key={h.value} className="text-center text-xs font-medium text-gray-500">
                                {h.label}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Timeline rows - one per hour */}
                {hours.map((hour) => (
                    <div key={hour.value} className="flex items-start border-b border-gray-50 py-2 hover:bg-gray-50/50 transition">
                        <div className="w-24 flex-shrink-0 text-sm text-gray-500 font-medium">
                            {hour.label}
                        </div>
                        <div className="flex-1 grid grid-cols-9 gap-1">
                            {hours.map((col) => {
                                const isCurrent = col.value === hour.value;
                                const tasksAtThisHour = tasks.filter(t => parseInt(t.time.split(':')[0]) === col.value);
                                // Show tasks only in the matching column
                                return (
                                    <div key={col.value} className="relative min-h-[50px]">
                                        {isCurrent && tasksAtThisHour.map((task) => (
                                            <div
                                                key={task.id}
                                                className="absolute inset-x-0 top-0 mx-0.5 p-1.5 rounded-lg text-xs bg-indigo-50 border border-indigo-200 text-indigo-800 shadow-sm"
                                                style={{
                                                    background: task.priority === 'High' ? '#fee2e2' :
                                                               task.priority === 'Medium' ? '#fef3c7' : '#d1fae5',
                                                    borderColor: task.priority === 'High' ? '#fca5a5' :
                                                                 task.priority === 'Medium' ? '#fcd34d' : '#6ee7b7',
                                                }}
                                            >
                                                <div className="font-medium truncate">{task.title}</div>
                                                <div className="text-[10px] opacity-80 truncate">{task.dueDate}</div>
                                            </div>
                                        ))}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
    const [tasks, setTasks] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');
    const [view, setView] = useState('list'); // 'list', 'board', 'timeline'
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [deletingTask, setDeletingTask] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        setTasks(initialTasks);
    }, []);

    // Filter tasks
    const filteredTasks = tasks.filter((task) => {
        const matchesSearch =
            task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    // CRUD
    const handleCreate = (newTask) => setTasks((prev) => [newTask, ...prev]);
    const handleUpdate = (updatedTask) =>
        setTasks((prev) => prev.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
    const handleDelete = () => {
        if (deletingTask) {
            setTasks((prev) => prev.filter((t) => t.id !== deletingTask.id));
            setDeletingTask(null);
            setIsDeleteOpen(false);
        }
    };

    const openEditForm = (task) => {
        setEditingTask(task);
        setIsFormOpen(true);
    };
    const openDeleteConfirm = (task) => {
        setDeletingTask(task);
        setIsDeleteOpen(true);
    };
    const closeForm = () => {
        setIsFormOpen(false);
        setEditingTask(null);
    };
    const closeDelete = () => {
        setIsDeleteOpen(false);
        setDeletingTask(null);
    };
    const handleFormSave = (task) => {
        editingTask ? handleUpdate(task) : handleCreate(task);
        closeForm();
    };

    const statuses = ['All', ...new Set(tasks.map((t) => t.status))];
    const toggleSidebar = () => setSidebarOpen((prev) => !prev);

    // Stats
    const total = tasks.length;
    const todo = tasks.filter(t => t.status === 'To Do').length;
    const doing = tasks.filter(t => t.status === 'Doing').length;
    const done = tasks.filter(t => t.status === 'Done').length;

    // Determine which view component to render
    const renderView = () => {
        switch (view) {
            case 'list':
                return <ListView tasks={filteredTasks} onEdit={openEditForm} onDelete={openDeleteConfirm} />;
            case 'board':
                return <BoardView tasks={filteredTasks} onEdit={openEditForm} onDelete={openDeleteConfirm} />;
            case 'timeline':
                return <TimelineView tasks={filteredTasks} />;
            default:
                return null;
        }
    };

    return (
        <div className="flex h-screen bg-gray-50/50 overflow-hidden">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="bg-white border-b border-gray-200 px-4 md:px-6 h-16 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleSidebar}
                            className="p-2 -ml-2 rounded-lg hover:bg-gray-100 lg:hidden"
                        >
                            <Menu className="w-5 h-5 text-gray-600" />
                        </button>
                        <h2 className="text-lg font-semibold text-gray-800 hidden sm:block">Task Management</h2>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600 hidden sm:inline">Welcome, Admin</span>
                        <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold text-sm">
                            A
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6">
                    <div className="max-w-7xl mx-auto">
                        {/* Page Header with View Toggle and Add Button */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <div>
                                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 tracking-tight">
                                    Tasks
                                </h1>
                                <p className="text-gray-500 text-sm">Manage your tasks across different views</p>
                            </div>
                            <div className="flex items-center gap-3">
                                {/* View toggle buttons */}
                                <div className="flex bg-gray-100 rounded-xl p-1">
                                    <button
                                        onClick={() => setView('list')}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                                            view === 'list' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                    >
                                        <List className="w-4 h-4" />
                                        <span className="hidden sm:inline">List</span>
                                    </button>
                                    <button
                                        onClick={() => setView('board')}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                                            view === 'board' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                    >
                                        <LayoutGrid className="w-4 h-4" />
                                        <span className="hidden sm:inline">Board</span>
                                    </button>
                                    <button
                                        onClick={() => setView('timeline')}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                                            view === 'timeline' ? 'bg-white shadow-sm text-gray-800' : 'text-gray-500 hover:text-gray-700'
                                        }`}
                                    >
                                        <ClockIcon className="w-4 h-4" />
                                        <span className="hidden sm:inline">Timeline</span>
                                    </button>
                                </div>
                                <button
                                    onClick={() => {
                                        setEditingTask(null);
                                        setIsFormOpen(true);
                                    }}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition shadow-sm shadow-indigo-200"
                                >
                                    <Plus className="w-5 h-5" />
                                    New Task
                                </button>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total</p>
                                <p className="text-2xl font-bold text-gray-800">{total}</p>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">To Do</p>
                                <p className="text-2xl font-bold text-blue-600">{todo}</p>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Doing</p>
                                <p className="text-2xl font-bold text-amber-600">{doing}</p>
                            </div>
                            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Done</p>
                                <p className="text-2xl font-bold text-emerald-600">{done}</p>
                            </div>
                        </div>

                        {/* Search & Filter (hidden in timeline view) */}
                        {view !== 'timeline' && (
                            <div className="flex flex-col sm:flex-row gap-4 mb-6">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search tasks by title or description..."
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
                        )}

                        {/* Render the selected view */}
                        {renderView()}

                        {/* Footer info */}
                        <div className="mt-4 text-xs text-gray-400 text-center">
                            Showing {filteredTasks.length} of {tasks.length} tasks
                        </div>
                    </div>
                </div>
            </div>

            {/* Modals */}
            <TaskFormModal
                isOpen={isFormOpen}
                onClose={closeForm}
                onSave={handleFormSave}
                task={editingTask}
                isEditing={!!editingTask}
            />
            <DeleteConfirmModal
                isOpen={isDeleteOpen}
                onClose={closeDelete}
                onConfirm={handleDelete}
                task={deletingTask}
            />
        </div>
    );
}