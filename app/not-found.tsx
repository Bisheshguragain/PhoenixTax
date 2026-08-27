import Link from "next/link";

export default function NotFound() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", background: "#f8f9fa" }}>
      <section style={{ maxWidth: "560px", textAlign: "center", background: "white", padding: "3rem", borderRadius: "12px", boxShadow: "0 8px 30px rgba(0,0,0,0.08)" }}>
        <p style={{ color: "#d63031", fontWeight: 800, letterSpacing: "0.12em" }}>404</p>
        <h1 style={{ color: "#1a1a2e", fontFamily: "'Playfair Display', serif" }}>Page not found</h1>
        <p style={{ color: "#555", lineHeight: 1.7 }}>The page you requested is unavailable or may have moved.</p>
        <Link href="/" className="btn-phoenix-red" style={{ marginTop: "1rem", textDecoration: "none" }}>Return Home</Link>
      </section>
    </main>
  );
}
