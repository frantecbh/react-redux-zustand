import { configureStore, createSlice } from "@reduxjs/toolkit";
import { useSelector, type TypedUseSelectorHook } from "react-redux";

const todoSlice = createSlice({
  name: 'todo',
  initialState: ['fazer café', 'Estudar Ingles'],
  reducers:{
    add: (state, action) => {
      // console.log(state, action)
      state.push(action.payload.newTodo)
    }
  }
})

export const store = configureStore({
  reducer: {
    todo: todoSlice.reducer
  }
})

export const { add } = todoSlice.actions

export const useAppSelector: TypedUseSelectorHook<ReturnType<typeof store.getState> > = useSelector