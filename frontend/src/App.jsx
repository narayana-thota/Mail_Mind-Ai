import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8002";

export default function App() {
  const [backendOk, setBackendOk] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then((res) => res.json())
      .then((data) => setBackendOk(data.status === "ok"))
      .catch(() => setBackendOk(false));
  }, []);

  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: "24px" }}>
      <h1>MailMind AI</h1>
      <p>{backendOk ? "Backend connected ✅" : "Backend not connected ❌"}</p>
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "16px" }}>
        {["High", "Medium", "Low"].map((priority) => (
          <div key={priority} style={{ border: "1px solid #ddd", borderRadius: "12px", padding: "16px" }}>
            <h2>{priority}</h2>
            <p>No tasks yet.</p>
          </div>
        ))}
      </section>
    </main>
  );
}