import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
    const {
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        editTask,
        editingTask
    } = useLocalStorage();

    const pendingTasksCount = tasks.filter((t) => !t.done).length; 
        
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
            <h1 className="text-3xl font-bold mb-6">To-Do List</h1>
            <div className="w-full max-w-md flex flex-col gap-4">
                <TaskInput
                    addTask={addTask}
                    editingTask={editingTask}
                    tasksCount={pendingTasksCount}
                />
                <TaskList
                    tasks={tasks}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                    editTask={editTask}
                />
            </div>
        </div>
    )
}

export default App;