import * as z from "zod";
import { id } from "zod/locales";


interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

interface TaskState {
    todos: Todo[],
    length: number,
    completed: number,
    pending: number
}

const TodoScheme = z.object({

    id: z.number(),
    text: z.string(),
    completed: z.boolean(),

});

const TaskStateScheme = z.object({

    todos: z.array(TodoScheme),
    length: z.number(),
    completed: z.number(),
    pending: z.number()

});



export const getTasksInitialValue = (): TaskState => {

    const localStorageState = localStorage.getItem('task-state');

    if (!localStorageState) {

        return {
            todos: [],
            completed: 0,
            pending: 0,
            length: 0
        }

    }

    const result = TaskStateScheme.safeParse(JSON.parse(localStorageState));

    if (result.error) {
        console.log(result.error);

    }

    return JSON.parse(localStorageState);

}

export type TaskAction =
    { type: 'TOGGLE_TODO', payload: number } |
    { type: 'DELETE_TODO', payload: number } |
    { type: 'ADD_TODO', payload: string }

//Siempre retorna algo. Resuelve un nuevo estado basado en los documentos
export const taskReducer = (state: TaskState, action: TaskAction): TaskState => {


    switch (action.type) {
        case 'ADD_TODO': {

            const newTodo: Todo = {
                id: Date.now() + 1,
                text: action.payload,
                completed: false
            }


            return {
                ...state,
                todos: [...state.todos, newTodo],
                length: state.todos.length + 1,
                pending: state.pending + 1
            };


        }
        case 'DELETE_TODO': {

            const currentTodos = state.todos.filter((t) => {
                return t.id !== action.payload
            })

            return {
                ...state,
                todos: state.todos.filter((t) => {
                    if (t.id !== action.payload) {
                        return t;
                    }
                }),
                length: state.todos.length - 1,
                pending: currentTodos.filter((t) => t.completed).length,
                completed: currentTodos.filter((t) => !t.completed).length

                //completed:taskToRemove==true?

            }
        }

        case 'TOGGLE_TODO': {

            const todosUpdated = state.todos.map((t) => {
                if (t.id === action.payload) {

                    return {
                        ...t,
                        completed: !t.completed
                    };
                } else {
                    return t;
                }

            });

            return {
                ...state,
                todos: todosUpdated,
                pending: todosUpdated.filter((t) => t.completed).length,
                completed: todosUpdated.filter((t) => !t.completed).length
            };
        }


        default:

            return state;
    }



    return state;
}