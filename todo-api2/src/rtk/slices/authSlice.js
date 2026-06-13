import { createSlice } from '@reduxjs/toolkit'
import { register, login } from '../../api/apiAuth'

const initialState = {
  token: localStorage.getItem('token') || null,
  error: null,
  loading: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true
      })
      .addCase(register.fulfilled, (state, action) => {
        state.token = action.payload.access_token
        state.loading = false

        localStorage.setItem('token', action.payload.access_token)
      })
      .addCase(register.rejected, (state, action) => {
        state.error = action.payload
      })
      .addCase(login.pending, (state) => {
        state.loading = true
      })
      .addCase(login.fulfilled, (state, action) => {
        state.token = action.payload.access_token
        state.loading = false

        localStorage.setItem('token', action.payload.access_token)
      })
      .addCase(login.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

export default authSlice.reducer
