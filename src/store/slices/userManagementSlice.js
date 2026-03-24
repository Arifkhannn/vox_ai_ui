import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  users: [
    { id: nanoid(), name: "Harsh Jaiswal", handle: "@harsh", role: "Admin", status: "Active" },
    { id: nanoid(), name: "Jim Button", handle: "@JimButton", role: "HR Admin", status: "Active" },
    { id: nanoid(), name: "Agent 01", handle: "@agent01", role: "Agent", status: "Inactive" },
  ],
  query: "",
};

const userManagementSlice = createSlice({
  name: "userManagement",
  initialState,
  reducers: {
    setUserQuery(state, action) {
      state.query = action.payload;
    },
    addUser(state, action) {
      const { name, handle, role } = action.payload;
      state.users.unshift({ id: nanoid(), name, handle, role, status: "Active" });
    },
    toggleUserStatus(state, action) {
      const id = action.payload;
      const user = state.users.find((u) => u.id === id);
      if (!user) return;
      user.status = user.status === "Active" ? "Inactive" : "Active";
    },
  },
});

export const { setUserQuery, addUser, toggleUserStatus } = userManagementSlice.actions;
export default userManagementSlice.reducer;

