import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  token: null,
  userId: null,
  userInfo: null,
};

export const userReducer = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setToken: (state, action) => {
      state.token = action.payload;
    },
    setUserId: (state, action) => {
      state.userId = action.payload;
    },
    setUserInfo: (state, action) => {
      state.userInfo = action.payload;
    },
  },
});

export const {setToken, setUserId, setUserInfo} = userReducer.actions;
export default userReducer.reducer;
