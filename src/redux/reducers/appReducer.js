import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  ww: null,
  wh: null,
  openCategoryFab: false,
  openTodoFab: false,
  categoryId: null,
  calendarDate: null,
  openCategoryPremiumAlert: false,
  openTodoPremiumAlert: false,
  openColorPalette: false,
};

export const appReducer = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setWW: (state, action) => {
      state.ww = action.payload;
    },
    setWH: (state, action) => {
      state.wh = action.payload;
    },
    setOpenCategoryFab: (state, action) => {
      state.openCategoryFab = action.payload;
    },
    setOpenTodoFab: (state, action) => {
      state.openTodoFab = action.payload;
    },
    setCategoryId: (state, action) => {
      state.categoryId = action.payload;
    },
    setCalendarDate: (state, action) => {
      state.calendarDate = action.payload;
    },
    setOpenCategoryPremiumAlert: (state, action) => {
      state.openCategoryPremiumAlert = action.payload;
    },
    setOpenTodoPremiumAlert: (state, action) => {
      state.openTodoPremiumAlert = action.payload;
    },
    setOpenColorPalette: (state, action) => {
      state.openColorPalette = action.payload;
    },
  },
});

export const {
  setWW,
  setWH,
  setOpenCategoryFab,
  setOpenTodoFab,
  setCategoryId,
  setCalendarDate,
  setOpenCategoryPremiumAlert,
  setOpenTodoPremiumAlert,
  setOpenColorPalette,
} = appReducer.actions;
export default appReducer.reducer;
