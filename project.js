import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./" // important for GitHub Pages
});
const projects = [
  {
    title: "AI Chatbot",
    desc: "A chatbot built with Python and NLP to answer student queries.",
    link: "https://github.com/username/ai-chatbot"
  },
  {
    title: "Weather App",
    desc: "Fetches live weather data using an API.",
    link: "https://github.com/username/weather-app"
  },
  {
    title: "Portfolio Website",
    desc: "Personal portfolio showcasing skills and projects.",
    link: "https://github.com/username/portfolio"
  }
];

export default projects;
