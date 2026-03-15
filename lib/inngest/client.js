import { Inngest } from "inngest";

// Create a client to send and receive events
export const inngest = new Inngest({ 
  id: "AI Coders",
  name: "AI Coders",
  credentials: {
    gemini: {
      apikey: process.env.GEMINI_API_KEY,
    },

  },
 });
