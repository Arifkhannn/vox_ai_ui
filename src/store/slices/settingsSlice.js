import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: "dark",
  notifications: true,
  autoAssignLeads: false,
  timezone: "Asia/Kolkata",
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    setSetting(state, action) {
      const { key, value } = action.payload;
      state[key] = value;
    },
  },
});

export const { setSetting } = settingsSlice.actions;
export default settingsSlice.reducer;

