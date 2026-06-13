import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const getTasks = createAsyncThunk(
  'tasks/getTasks',
  async (_, thunkAPI) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get(
        'https://todo-redev.onrender.com/api/todos?page=1&limit=10',
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      return response.data.data
    } catch (error) {
      thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

export const addTask = createAsyncThunk(
  'tasks/addTask',
  async (values, thunkAPI) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(
        'https://todo-redev.onrender.com/api/todos',
        values,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      )
      console.log(response.data);
      
      return response.data
    } catch (error) {
      thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)
