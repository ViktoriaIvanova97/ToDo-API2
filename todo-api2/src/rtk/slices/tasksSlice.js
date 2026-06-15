import { createSlice } from '@reduxjs/toolkit'
import {
  getTasks,
  addTask,
  changeTask,
  completedTask,
  deletedTask,
} from '../../api/apiTasks'

const initialState = {
  tasks:[],
  error: null,
  loading: false,
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTasks.fulfilled, (state, action) => {
        state.tasks = action.payload
        state.loading = false
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload)
      })
      .addCase(changeTask.fulfilled, (state, action) => {
        const task = state.tasks.find((el) => el.id === action.payload.id)
        if (task) {
          task.title = action.payload.title
        }
      })
      .addCase(completedTask.fulfilled, (state, action) => {
        const task = state.tasks.find((el) => el.id === action.payload.id)
        if (task) {
          task.completed = action.payload.completed
        }
      })
      .addCase(deletedTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((el) => el.id !== action.payload)
      })
      .addMatcher(
        (action) => action.type.endsWith('/pending'),
        (state) => {
          state.loading = true
        }
      )
      .addMatcher(
        (action) => action.type.endsWith('/rejected'),
        (state, action) => {
          state.loading = false
          state.error = action.payload
        }
      )
  },
})

export default tasksSlice.reducer
