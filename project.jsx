import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProjectCard from "./components/ProjectCard";
import projects from "./data/projects";

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: "2rem" }}>
        <h1>🎓 Student Project Showcase</h1>
        <p>Explore innovative projects created by students.</p>
        <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
          {projects.map((p, i) => (
            <ProjectCard key={i} {...p} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
export default function Navbar() {
  return (
    <nav style={{ background: "#4CAF50", padding: "1rem", color: "white" }}>
      <h2>Student Showcase</h2>
    </nav>
  );
}
export default function Footer() {
  return (
    <footer style={{ background: "#f1f1f1", padding: "1rem", textAlign: "center" }}>
      <p>&copy; 2026 Student Project Showcase</p>
    </footer>
  );
}
export default function ProjectCard({ title, desc, link }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "1rem", borderRadius: "8px", background: "#fff" }}>
      <h3>{title}</h3>
      <p>{desc}</p>
      {link && <a href={link} target="_blank" rel="noopener noreferrer">View Project</a>}
    </div>
  );
}
