import { createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'


export const register = createAsyncThunk(
  'auth/register',
  async (value, thunkAPI) => {
    try {
      const response = await axios.post(
        'https://todo-redev.onrender.com/api/auth/register',
        value,
        { accept: 'application/json', 'Content-Type': 'application/json' }
      )

      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)

export const login = createAsyncThunk(
  'auth/login',
  async (value, thunkAPI) => {
    try {
      const response = await axios.post(
        'https://todo-redev.onrender.com/api/auth/login',
        value,
        { accept: 'application/json', 'Content-Type': 'application/json' }
      )

      return response.data
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message)
    }
  }
)
