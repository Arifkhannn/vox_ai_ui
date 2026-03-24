import { createSlice, nanoid } from "@reduxjs/toolkit";

function makeLead(overrides = {}) {
  return {
    id: nanoid(),
    uniqueId: "#HashCodeForMapping",
    name: "@UserID",
    number: "+91 9876543214",
    interestedIn: "Distribtorship",
    assignedTo: "Harsh Jaiswal",
    sector: "P3SBIN43",
    status: "Interested",
    ...overrides,
  };
}

const initialState = {
  totalLeads: 7925,
  filters: {
    device: "Iphone 17 Pro",
    assignedTo: "@Username",
    sector: "SF2D3",
    leadStatus: "Nil",
    leadType: "Fresh",
  },
  page: 1,
  pageSize: 10,
  leads: Array.from({ length: 18 }).map(() => makeLead()),
};

const leadsSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {
    setFilter(state, action) {
      const { key, value } = action.payload;
      state.filters[key] = value;
      state.page = 1;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    setPageSize(state, action) {
      state.pageSize = action.payload;
      state.page = 1;
    },
  },
});

export const { setFilter, setPage, setPageSize } = leadsSlice.actions;
export default leadsSlice.reducer;

