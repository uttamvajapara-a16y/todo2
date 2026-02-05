import { createSlice , nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{id: 1 , text: "Hello World" }] ,
    editingTodo : null
}

export const todoSlice = createSlice({
    name: 'todo' ,
    initialState ,
    reducers: {
        addTodo : (state , action) => {
            const todo = {
                id: nanoid() ,
                text: action.payload
            }
            state.todos.push(todo) ;
        } ,
        removeTodo : (state , action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        } ,
        updateTodo: (state , action) => {
            const todo = state.todos.find(todo => todo.id === action.payload.id)
            if(todo){
                todo.text = action.payload.text ;
            }
        } ,
        setEditingTodo : (state , action) => {
            state.editingTodo = action.payload
        } ,
        clearEditingTodo : (state , action) => {
            state.editingTodo = null
        }
    }
})

export const {addTodo , removeTodo , updateTodo , setEditingTodo ,  clearEditingTodo} = todoSlice.actions

export default todoSlice.reducer