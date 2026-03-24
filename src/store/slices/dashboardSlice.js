import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  activeIntegrations: [
    { name: "WhatsApp API", iconKey: "whatsapp", iconClassName: "text-green-500 w-5 h-5" },
    { name: "Excel", iconKey: "excel", iconClassName: "text-green-600 w-5 h-5" },
    { name: "Google Sheets", iconKey: "googlesheets", iconClassName: "text-green-500 w-5 h-5" },
    { name: "Google Calendar", iconKey: "googlecalendar", iconClassName: "text-blue-500 w-5 h-5" },
    { name: "Zoom", iconKey: "zoom", iconClassName: "text-blue-500 w-5 h-5" },
  ],
  leadSourceBars: [
    { height: "45%", iconKey: "instagram", iconClassName: "text-pink-500" },
    { height: "75%", iconKey: "meta", iconClassName: "text-blue-500" },
    { height: "35%", iconKey: "messenger", iconClassName: "text-blue-400" },
    { height: "65%", iconKey: "whatsappSolid", iconClassName: "text-green-500" },
    { height: "85%", iconKey: "google", iconClassName: "text-red-500" },
    { height: "20%", iconKey: null, iconClassName: "" },
    { height: "20%", iconKey: null, iconClassName: "" },
  ],
  leadMatrix: [
    { label: "Total Leads", width: "85%", color: "bg-[#B7C3D7]" },
    { label: "Total AI Agent", width: "45%", color: "bg-[#F4D35E]" },
    { label: "Total Human Agent", width: "65%", color: "bg-[#F4D35E]" },
    { label: "Total Lead Process", width: "60%", color: "bg-[#B7C3D7]" },
    { label: "Not Interested", width: "40%", color: "bg-[#F6B6B6]" },
    { label: "Re-Scheduled", width: "35%", color: "bg-[#D4B5F9]" },
    { label: "Interested", width: "25%", color: "bg-[#B7E4C7]" },
  ],
  campaigns: ["#Campaign_ID", "#Campaign_ID", "#Campaign_ID", "#Campaign_ID"],
  sidebarItems: [
    { name: "All Integration", iconKey: "integration" },
    { name: "General Integration", iconKey: "integration" },
    { name: "Load Management", iconKey: "layers" },
    { name: "User Management", iconKey: "user" },
    { name: "Settings", iconKey: "settings" },
  ],
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
});

export default dashboardSlice.reducer;

