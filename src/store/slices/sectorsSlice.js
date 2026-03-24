import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  sectors: [
    { id: nanoid(), code: "SF2D3", name: "Sector SF2D3", leadCount: 1240, active: true },
    { id: nanoid(), code: "P3SBIN43", name: "Sector P3SBIN43", leadCount: 980, active: true },
    { id: nanoid(), code: "A1", name: "Sector A1", leadCount: 420, active: false },
  ],
  query: "",
};

const sectorsSlice = createSlice({
  name: "sectors",
  initialState,
  reducers: {
    setSectorQuery(state, action) {
      state.query = action.payload;
    },
    toggleSectorActive(state, action) {
      const id = action.payload;
      const sector = state.sectors.find((s) => s.id === id);
      if (sector) sector.active = !sector.active;
    },
    addSector(state, action) {
      const { code, name } = action.payload;
      state.sectors.unshift({ id: nanoid(), code, name, leadCount: 0, active: true });
    },
  },
});

export const { setSectorQuery, toggleSectorActive, addSector } = sectorsSlice.actions;
export default sectorsSlice.reducer;

