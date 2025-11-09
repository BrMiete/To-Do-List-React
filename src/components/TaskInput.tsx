import { useState, useEffect } from "react";
import { Task } from "../types/Task";

interface TaskInputProps {
    addTask: (text: string) => void;
    editingTask: Task | null;
    tasksCount: number;
}

export function TaskInput({addTask, editingTask, tasksCount}: TaskInputProps) {
    const [input, setInput] = useState('');
    
    useEffect(() => {
        if (editingTask) setInput(editingTask.text);
    }, [editingTask]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        addTask(input.trim());
        setInput('');
    };

    return (
        <div className="p-4 bg-white shadow-md rounded-2xl flex flex-col gap-3">
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="text"
                    placeholder="Escribe una tarea"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-xl p-2 outline-none focus:ring focus:ring-blue-300"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition"
                >{editingTask ? "Actualizar" : "Agregar"}</button>
            </form>
            <p className="text-gray-500 text-sm">Tareas Pendientes: {tasksCount}</p>
        </div>
    )
}