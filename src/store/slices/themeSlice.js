import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isDarkMode: localStorage.getItem('darkMode') === 'true',
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.isDarkMode = !state.isDarkMode
      localStorage.setItem('darkMode', state.isDarkMode)
    },
  },
})

export const { toggleDarkMode } = themeSlice.actions
export default themeSlice.reducer
