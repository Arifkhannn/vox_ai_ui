import { configureStore } from "@reduxjs/toolkit";
import dashboardReducer from "./slices/dashboardSlice";
import uiReducer from "./slices/uiSlice";
import userReducer from "./slices/userSlice";
import leadsReducer from "./slices/leadsSlice";
import integrationsReducer from "./slices/integrationsSlice";
import scheduleReducer from "./slices/scheduleSlice";
import sectorsReducer from "./slices/sectorsSlice";
import settingsReducer from "./slices/settingsSlice";
import userManagementReducer from "./slices/userManagementSlice";

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
    ui: uiReducer,
    user: userReducer,
    leads: leadsReducer,
    integrations: integrationsReducer,
    schedule: scheduleReducer,
    sectors: sectorsReducer,
    settings: settingsReducer,
    userManagement: userManagementReducer,
  },
});
