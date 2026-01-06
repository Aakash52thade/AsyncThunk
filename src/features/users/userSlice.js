import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const initialState = {
  list: [],
  status: "idle", // idle | loading | succeeded | failed
  error: null
}

// ASYNC THUNK
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users")
    if (!res.ok) {
      throw new Error("Failed to fetch users")
    }
    const data = await res.json()
    return data
  }
)

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "succeeded"
        state.list = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.error.message
      })
  }
})

export default usersSlice.reducer
