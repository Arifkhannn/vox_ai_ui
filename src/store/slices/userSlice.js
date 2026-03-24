import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  username: "USERNAME",
  handle: "@Username",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUsername(state, action) {
      state.username = action.payload;
    },
    setHandle(state, action) {
      state.handle = action.payload;
    },
  },
});

export const { setUsername, setHandle } = userSlice.actions;
export default userSlice.reducer;

