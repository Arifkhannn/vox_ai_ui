import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  viewMode: "campaign",
  day: "09",
  month: "09",
  year: "09",
  times: ["11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06"],
  dates: ["11 Jan", "12 Jan", "13 Jan", "14 Jan", "15 Jan", "16 Jan", "17 Jan"],
  pins: [
    { id: nanoid(), dateIdx: 0, timeIdx: 0, title: "#CMPIIJAOI", subtitle: "Campaign Objective Here", range: "11:00 AM - 12:10 PM" },
    { id: nanoid(), dateIdx: 1, timeIdx: 2, title: "#CMPIIJAOI", subtitle: "Campaign Objective Here", range: "11:00 AM - 12:10 PM" },
    { id: nanoid(), dateIdx: 3, timeIdx: 1, title: "#CMPIIJAOI", subtitle: "Campaign Objective Here", range: "11:00 AM - 12:10 PM" },
    { id: nanoid(), dateIdx: 2, timeIdx: 4, title: "#CMPIIJAOI", subtitle: "Campaign Objective Here", range: "11:00 AM - 12:10 PM" },
    { id: nanoid(), dateIdx: 4, timeIdx: 3, title: "#CMPIIJAOI", subtitle: "Campaign Objective Here", range: "11:00 AM - 12:10 PM" },
    { id: nanoid(), dateIdx: 6, timeIdx: 5, title: "#CMPIIJAOI", subtitle: "Campaign Objective Here", range: "11:00 AM - 12:10 PM" },
  ],
};

const scheduleSlice = createSlice({
  name: "schedule",
  initialState,
  reducers: {
    setDatePart(state, action) {
      const { key, value } = action.payload;
      if (key === "day") state.day = value;
      if (key === "month") state.month = value;
      if (key === "year") state.year = value;
    },
    setViewMode(state, action) {
      state.viewMode = action.payload;
    },
  },
});

export const { setDatePart, setViewMode } = scheduleSlice.actions;
export default scheduleSlice.reducer;

