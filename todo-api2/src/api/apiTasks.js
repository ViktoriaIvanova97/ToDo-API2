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

      return response.data
    } catch (error) {
      thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

export const changeTask = createAsyncThunk(
  'tasks/changeTask',
  async ({ id, title }, thunkAPI) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.patch(
        `https://todo-redev.onrender.com/api/todos/${id}`,
        { title },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      )

      return response.data
    } catch (error) {
      thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

export const completedTask = createAsyncThunk(
  'tasks/completedTask',
  async ({ id, completed }, thunkAPI) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.patch(
        `https://todo-redev.onrender.com/api/todos/${id}`,
        { completed },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      )

      return response.data
    } catch (error) {
      thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

export const deletedTask = createAsyncThunk(
  'task/deletedTask',
  async (id, thunkAPI) => {
    try {
      const token = localStorage.getItem('token')
      const response = await axios.delete(
        `https://todo-redev.onrender.com/api/todos/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      return id
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)
