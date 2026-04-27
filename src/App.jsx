import { useState } from "react"

export default function App() {
  const [user, setUser] = useState(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  // LOGIN SCREEN
  if (!user) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #1a0033, #000)",
        color: "white",
        fontFamily: "Arial"
      }}>
        <div style={{
          width: 320,
          padding: 24,
          background: "rgba(0,0,0,0.6)",
          border: "1px solid #333",
          borderRadius: 12
        }}>
          <h2 style={{ textAlign: "center", marginBottom: 16 }}>
            OBASECLAB ACCESS
          </h2>

          <input
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: "100%", padding: 10, marginBottom: 10 }}
          />

          <input
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: "100%", padding: 10, marginBottom: 16 }}
          />

          <button
            onClick={() => setUser({ email })}
            style={{
              width: "100%",
              padding: 10,
              background: "#4f46e5",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            Enter Cyber Lab
          </button>
        </div>
      </div>
    )
  }

  // DASHBOARD
  return (
    <div style={{
      minHeight: "100vh",
      background: "#05010a",
      color: "white",
      fontFamily: "Arial"
    }}>

      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        padding: 16,
        borderBottom: "1px solid #222"
      }}>
        <h2>OBASECLAB</h2>
        <div>{user.email}</div>
      </div>

      {/* HERO */}
      <div style={{ textAlign: "center", padding: 40 }}>
        <h1 style={{
          fontSize: 36,
          background: "linear-gradient(to right, red, blue)",
          WebkitBackgroundClip: "text",
          color: "transparent"
        }}>
          Enterprise Cyber Lab
        </h1>
        <p style={{ color: "#aaa" }}>
          Red Team vs Blue Team Simulation Environment
        </p>
      </div>

      {/* PANELS */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
        gap: 16,
        padding: 20
      }}>

        <div style={{ background: "#220000", padding: 16, borderRadius: 10 }}>
          🔴 Red Team Attack
          <p style={{ color: "#aaa" }}>Simulated phishing & intrusion</p>
        </div>

        <div style={{ background: "#001122", padding: 16, borderRadius: 10 }}>
          🔵 Blue Team Defense
          <p style={{ color: "#aaa" }}>Detection & mitigation layer</p>
        </div>

        <div style={{ background: "#111", padding: 16, borderRadius: 10 }}>
          📡 Live Monitoring
          <p style={{ color: "#aaa" }}>Threat intelligence feed active</p>
        </div>

      </div>

      {/* FOOTER */}
      <div style={{ textAlign: "center", marginTop: 40, color: "#666" }}>
        Cybersecurity Training Platform
      </div>

    </div>
  )
}