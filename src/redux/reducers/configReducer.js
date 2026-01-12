import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  darkMode: false,
  language: null,
};

export const configReducer = createSlice({
  name: 'config',
  initialState,
  reducers: {
    setDarkMode: (state, action) => {
      state.darkMode = action.payload;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
  },
});

export const {setDarkMode, setLanguage} = configReducer.actions;
export default configReducer.reducer;
