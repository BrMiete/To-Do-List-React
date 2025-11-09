import { useState, useEffect } from 'react';
import { Task } from '../types/Task';
import { getLocalStorageItem, setLocalStorageItem } from '../utils/local-storage-utils';

export function useLocalStorage() {
    const [tasks, setTasks] = useState<Task[]>(getLocalStorageItem('tasks') || []);
    const [editingTask, setEditingTask] = useState<Task | null>(null);

    useEffect(() => {
        setLocalStorageItem('tasks', tasks);
    }, [tasks])

    const addTask = (text: string) => {
        //Actualizar la tarea existente
        if (editingTask) {
            setTasks(tasks.map(t => t.id === editingTask.id ? {...t, text: text} : t))
            setEditingTask(null);
        } else {
            //Agregar una nueva tarea
            const newTask: Task = {
                id: Date.now(),
                text: text,
                done: false
            };
            setTasks(tasks => [...tasks, newTask]);
        }
    };

    //Cambiamos la tarea entre completada y pendiente
    const toggleTask = (id: number) => {
        setTasks(tasks.map(t => t.id === id ? {...t, done: !t.done} : t));
    };

    //Para eliminar una tarea
    const deleteTask = (id: number) => {
        setTasks(tasks.filter(t => t.id !== id))
    };

    //Para editar una tarea
    const editTask = (task: Task) => {
        setEditingTask(task);
    };

    //Retornamos las funciones para ser utilizadas en otros componentes
    return {
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        editTask,
        editingTask,
        setEditingTask
    };
}