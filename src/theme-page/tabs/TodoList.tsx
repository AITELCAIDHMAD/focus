import { DeleteOutlined, HolderOutlined, PlusCircleOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";

const STORAGE_KEY = 'focus-board-columns';

interface Task {
    id: number;
    text: string;
    description?: string;
}

interface Column {
    id: string;
    title: string;
    tasks: Task[];
    color: string;
}

export default function TodoList() {
    const [inputValue, setInputValue] = useState('');
    const [columns, setColumns] = useState<Column[]>([
        { id: 'todo', title: 'To Do', tasks: [], color: 'from-purple-500 to-purple-600' },
        { id: 'in-progress', title: 'In Progress', tasks: [], color: 'from-blue-500 to-blue-600' },
        { id: 'done', title: 'Done', tasks: [], color: 'from-green-500 to-green-500' },
    ]);
    const [draggedTask, setDraggedTask] = useState<{ task: Task; fromColumnId: string } | null>(null);

    // Load columns from localStorage
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setColumns(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to load columns:', e);
            }
        }
    }, []);

    // Save columns to localStorage
    useEffect(() => {
        if (columns.some(col => col.tasks.length > 0)) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
        }
    }, [columns]);

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            addTask();
        }
    };

    const addTask = () => {
        if (inputValue.trim()) {
            const newTask: Task = { id: Date.now(), text: inputValue };
            setColumns(prevColumns => prevColumns.map(col =>
                col.id === 'todo' ? { ...col, tasks: [...col.tasks, newTask] } : col
            ));
            setInputValue('');
        }
    };

    const deleteTask = (taskId: number, columnId: string) => {
        setColumns(prevColumns => prevColumns.map(col =>
            col.id === columnId ? { ...col, tasks: col.tasks.filter(t => t.id !== taskId) } : col
        ));
    };

    const handleDragStart = (task: Task, columnId: string) => {
        setDraggedTask({ task, fromColumnId: columnId });
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (toColumnId: string) => {
        if (!draggedTask) return;

        setColumns(prevColumns => prevColumns.map(col => {
            if (col.id === draggedTask.fromColumnId) {
                return { ...col, tasks: col.tasks.filter(t => t.id !== draggedTask.task.id) };
            }
            if (col.id === toColumnId) {
                return { ...col, tasks: [...col.tasks, draggedTask.task] };
            }
            return col;
        }));

        setDraggedTask(null);
    };

    return (
        <>
            <div className="mb-8 flex justify-center px-4">
                <div className="flex gap-3 max-w-4xl w-full">
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="What needs to be done?"
                            className="w-full px-5 py-4 text-base bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-purple-200/50 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        />
                    </div>
                    <button
                        onClick={addTask}
                        className="px-6 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none rounded-xl cursor-pointer font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group"
                    >
                        <PlusCircleOutlined className="text-lg group-hover:rotate-90 transition-transform" />
                        Add Card
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
                {columns.map(column => (
                    <div
                        key={column.id}
                        onDragOver={handleDragOver}
                        onDrop={() => handleDrop(column.id)}
                        className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20 shadow-xl flex flex-col"
                    >
                        <div className={`bg-gradient-to-r ${column.color} rounded-xl p-4 mb-4 shadow-lg`}>
                            <h3 className="text-lg font-bold text-white flex items-center justify-between">
                                {column.title}
                                <span className="text-sm font-normal bg-white/20 px-3 py-1 rounded-full">
                                    {column.tasks.length}
                                </span>
                            </h3>
                        </div>

                        <div className="flex flex-col gap-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                            {column.tasks.map(task => (
                                <div
                                    key={task.id}
                                    draggable
                                    onDragStart={() => handleDragStart(task, column.id)}
                                    className="bg-white/90 backdrop-blur-sm p-4 rounded-xl cursor-move shadow-md hover:shadow-xl transition-all text-sm text-slate-800 hover:bg-white group border border-transparent hover:border-purple-300"
                                >
                                    <div className="flex items-start gap-3">
                                        <HolderOutlined className="text-base text-slate-400 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                                        <span className="flex-1 leading-relaxed">{task.text}</span>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                deleteTask(task.id, column.id);
                                            }}
                                            className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-700 flex-shrink-0"
                                        >
                                            <DeleteOutlined className="text-base" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {column.tasks.length === 0 && (
                                <div className="text-center py-8 text-purple-200/50 text-sm">
                                    No tasks yet
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}