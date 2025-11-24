import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loggedIn: false,
  currentPage: 'dashboard',
  students: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    login: (state) => {
      state.loggedIn = true;
    },
    logout: (state) => {
      state.loggedIn = false;
    },
    setPage: (state, action) => {
      state.currentPage = action.payload;
    },
    addStudent: (state, action) => {
      state.students.push(action.payload);
    },
    removeStudent: (state, action) => {
      state.students = state.students.filter(s => s.id !== action.payload);
    },
    updateStudent: (state, action) => {
      const index = state.students.findIndex(s => s.id === action.payload.id);
      if (index !== -1) {
        state.students[index] = action.payload;
      }
    },
  },
});

export const { login, logout, setPage, addStudent, removeStudent, updateStudent } = userSlice.actions;
export default userSlice.reducer;