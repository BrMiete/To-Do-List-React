import { useState } from "react";
import { Task } from "../types/Task";

interface TaskListProps {
    tasks: Task[];
    toggleTask: (id: number) => void;
    deleteTask: (id: number) => void;
    editTask: (task: Task) => void;
}

export function TaskList({tasks, toggleTask, deleteTask, editTask}: TaskListProps) {
    const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all');

    const filteredTasks = tasks.filter((t) => {
        if (filter === 'completed') return t.done;
        if (filter === 'pending') return !t.done;
        return true;
    });

    return (
        <div className="mt-4 bg-white shadow-md rounded-2xl p-4">
            <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-semibold">Lista de Tareas</h2>
                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value as any)}
                    className="border rounded-xl p-1 text-sm"
                >
                    <option value="all">Todas</option>
                    <option value="completed">Completadas</option>
                    <option value="pending">Pendientes</option>
                </select>
            </div>
            <ul className="flex flex-col gap-2">
                {filteredTasks.length === 0 && (<p className="text-gray-400 text-sm">No hay tareas...</p>)}
                {filteredTasks.map((task) => (
                    <li
                        key={task.id}
                        className="flex justify-between items-center border-b pb-2 last:border-none"
                    >
                        <span
                            onClick={() => toggleTask(task.id)}
                            className={`flex-1 cursor-pointer ${task.done ? 'line-through text-gray-400' : ''}`}
                        >
                            {task.text}
                        </span>
                        <div className="flex gap-2">
                            <button
                                onClick={() => editTask(task)}
                                className="text-yellow-600 hover:text-yellow-800 text-sm">Editar</button>
                            <button
                                onClick={() => deleteTask(task.id)}
                                className="text-red-600 hover:text-red-800 text-sm">Borrar</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}