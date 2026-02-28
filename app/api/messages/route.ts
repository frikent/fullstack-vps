import { addMessage, listMessages } from "@/lib/db";

export async function GET() {
  const rows = listMessages();
  return Response.json({ ok: true, rows });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const content = String((body as any)?.content ?? "").trim();

  if (!content) {
    return new Response(JSON.stringify({ ok: false, error: "content required" }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const id = addMessage(content);
  return Response.json({ ok: true, id });
}
