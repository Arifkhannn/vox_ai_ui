import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    {
      id: nanoid(),
      name: "SIP",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "sip",
      connected: true,
    },
    {
      id: nanoid(),
      name: "Twilio",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "twilio",
      connected: false,
    },
    {
      id: nanoid(),
      name: "Zoom",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "zoom",
      connected: false,
    },
    {
      id: nanoid(),
      name: "Google Meet",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "googleMeet",
      connected: true,
    },
    {
      id: nanoid(),
      name: "Google Sheet",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "googleSheet",
      connected: true,
    },
    {
      id: nanoid(),
      name: "Google Doc",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "googleDoc",
      connected: false,
    },
    {
      id: nanoid(),
      name: "Google Calender",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "googleCalendar",
      connected: true,
    },
    {
      id: nanoid(),
      name: "SMS",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "sms",
      connected: false,
    },
    {
      id: nanoid(),
      name: "SMTP",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "smtp",
      connected: false,
    },
    {
      id: nanoid(),
      name: "Whats app API",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "whatsapp",
      connected: true,
    },
    {
      id: nanoid(),
      name: "Odoo",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "odoo",
      connected: false,
    },
    {
      id: nanoid(),
      name: "Zoho",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "zoho",
      connected: false,
    },
    {
      id: nanoid(),
      name: "Sales Force",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "salesforce",
      connected: false,
    },
    {
      id: nanoid(),
      name: "Lead Square",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "leadsquare",
      connected: false,
    },
    {
      id: nanoid(),
      name: "Hub Spot",
      description:
        "Use to integrate your own Virtual number with White listing on true caller. So if you want to integrate your own indian virtual number you will love this feature.",
      iconKey: "hubspot",
      connected: false,
    },
  ],
};

const integrationsSlice = createSlice({
  name: "integrations",
  initialState,
  reducers: {
    toggleIntegration(state, action) {
      const id = action.payload;
      const item = state.items.find((x) => x.id === id);
      if (item) item.connected = !item.connected;
    },
    setIntegrationConnected(state, action) {
      const { id, connected } = action.payload;
      const item = state.items.find((x) => x.id === id);
      if (item) item.connected = connected;
    },
  },
});

export const { toggleIntegration, setIntegrationConnected } = integrationsSlice.actions;
export default integrationsSlice.reducer;

