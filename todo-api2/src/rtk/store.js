import { configureStore, combineReducers } from '@reduxjs/toolkit'
import authReducer from '../rtk/slices/authSlice'
import tasksReducer from '../rtk/slices/tasksSlice'

const rootReducer = combineReducers({
  auth: authReducer,
  tasks: tasksReducer,
})

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})
