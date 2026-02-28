export default async function Home() {
  const res = await fetch("http://localhost:3000/api/messages", {
    cache: "no-store",
  });

  const data = await res.json();

  return (
    <main style={{ padding: 24, fontFamily: "system-ui", maxWidth: 800, margin: "0 auto" }}>
      <h1>Full-stack Next.js on VPS</h1>
      <p>Messages are stored in SQLite (data/app.db).</p>

      <form
        action={async (formData) => {
          "use server";
          const content = String(formData.get("content") ?? "").trim();
          if (!content) return;

          await fetch("http://localhost:3000/api/messages", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ content }),
          });
        }}
        style={{ display: "flex", gap: 8, marginTop: 16 }}
      >
        <input
          name="content"
          placeholder="Type a message..."
          style={{ flex: 1, padding: 10, borderRadius: 10, border: "1px solid #ddd" }}
        />
        <button style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid #ddd" }}>
          Send
        </button>
      </form>

      <h2 style={{ marginTop: 24 }}>Latest messages</h2>
      <pre style={{ background: "#f7f7f7", padding: 12, borderRadius: 12, overflow: "auto" }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </main>
  );
}
