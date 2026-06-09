import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  isMobileMenuOpen: false,
  isScrolled: false,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false
    },
    setScrolled: (state, action) => {
      state.isScrolled = action.payload
    },
  },
})

export const { toggleMobileMenu, closeMobileMenu, setScrolled } = uiSlice.actions
export default uiSlice.reducer