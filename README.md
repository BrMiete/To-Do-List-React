
# To-Do List

Tarea 9 - Introducción a React, de la asignatura "Tecnologías Emergentes de la Programación" del 5to Semestre de la carrera de Ingeniería Informática, de la Universidad Nacional de Itapúa (UNI).

## Custom Hooks
Un *Custom Hook* es una función que empieza con `use` y utiliza Hooks internos de React (`useState`, `useEffect`, etc.).

Sirve para extraer lógica de estado fuera de los componentes, y luego ser reutilizados en múltiples componentes.

### useLocalStorage.ts
Es el *Custom Hook* utilizado para manejar los estados de las tareas, así como la sincronización con el `localStorage` del navegador. Se encarga de:

- Cargar la lista de tareas desde el `localStorage` al montar.
- Sincronizar la lista de tareas al `localStorage` cada vez que cambien las tareas.
- Actualizar o Agregar una tarea.
- Intercambiar el estado de la tarea entre *Completada* y *Pendiente*.
- Editar una tarea.
- Eliminar una tarea.

Retorna los siguientes parámetros y funciones para ser reutilizados en otros componentes:

```tsx
return {
    tasks,
    addTask,
    deleteTask,
    toggleComplete,
    editTask,
    editingTask,
    setEditingTask,
  };
```

Así mismo, trabaja en conjunto con la utilidad *local-storage-utils.ts*, donde se listan las funciones necesarias para trabajar con el `localStorage` del navegador: `getLocalStorageItem`, `setLocalStorageItem`, `removeLocalStorageItem` y `clearLocalStorage`.

## Componentes
### TaskInput.tsx
Este componente se encarga capturar el *input* de la nueva tarea, para reutilizar la función `addTask`, donde se creará la misma y se añadirá a la lista de tareas pendientes.

Aquí también se autocompletará el *input* cuando se desee editar una tarea.

Además, cuenta con un contador de tareas pendientes.

### TaskList.tsx
Este componente se encarga de listar las tareas. Además, cuenta con un filtro para seleccionar entre las opciones *Todas*, *Completadas* y *Pendientes*.

Por cada tarea listada, se muestran dos botones: *Editar* y *Borrar*. Aquí, el componente hace uso de las funciones `editTask` y `deleteTask`, para editar o borrar la tarea deseada.

### App.tsx
Aquí se combinan los componentes anteriores.

Primero, se importan los parámetros y funciones desde `useLocalStorage`:
```tsx
import { useLocalStorage } from "./hooks/useLocalStorage";

const {
    tasks,
    addTask,
    deleteTask,
    toggleComplete,
    editTask,
    editingTask,
  } = useLocalStorage();
```

Así también, se importan los componentes `TaskInput` y `TaskList`:
```tsx
import { TaskInput } from "./components/TaskInput";
import { TaskList } from "./components/TaskList";
```

Posteriormente, a cada componente, se le retornan los parámetros y/o funciones que necesitan para trabajar con la lógica de estado de las tareas:
```tsx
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
```