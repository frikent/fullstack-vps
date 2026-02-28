export async function GET() {
  return Response.json({
    ok: true,
    service: "fullstack-vps",
    time: new Date().toISOString(),
  });
}
